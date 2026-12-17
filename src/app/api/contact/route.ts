import {
  inboxRecipients,
  internalEmail,
  isEmail,
  isSameOrigin,
  json,
  passesTurnstile,
  recordSubmission,
  sendMail,
} from "@/lib/server/mail";

// Topics on the contact form that belong to a division other than the main inbox.
const TOPIC_INBOX: Record<string, string> = {
  "Landscape lighting": "thinkocoltd@gmail.com",
  "Quality home": "thinkocoltd@gmail.com",
  "LED screen rental": "masharikigroove@gmail.com",
};

const text = (value: unknown, max: number) =>
  String(value ?? "")
    .trim()
    .slice(0, max);

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return json({ error: "Forbidden" }, 403);

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return json({ error: "Invalid request" }, 400);

  // Hidden field real visitors never fill in; pretend success so bots move on.
  if (text(body.website, 200)) return json({ ok: true });

  const name = text(body.name, 120);
  const email = text(body.email, 200);
  const company = text(body.company, 200);
  const phone = text(body.phone, 60);
  const enquiryType = text(body.enquiryType, 60);
  const message = text(body.message, 5000);

  if (!name || !message || !isEmail(email)) {
    return json({ error: "Please provide your name, a valid email and a message." }, 400);
  }
  if (!(await passesTurnstile(request, text(body.turnstileToken, 4000)))) {
    return json({ error: "Verification failed. Please try again." }, 400);
  }

  const main = inboxRecipients();
  const division = TOPIC_INBOX[enquiryType];
  const to = division ? [division] : main.to;
  const cc = main.cc.filter((address) => address !== division);
  const mail = await sendMail({
    to,
    cc,
    replyTo: email,
    subject: `Website enquiry (${enquiryType || "General"}) from ${name}`,
    html: internalEmail(
      "New message from the website contact form",
      [
        ["Name", name],
        ["Email", email],
        ["Company", company],
        ["Phone", phone],
        ["Enquiry type", enquiryType],
      ],
      message,
    ),
  });

  const recorded = await recordSubmission({
    kind: "contact",
    name,
    email,
    phone,
    company,
    subject: enquiryType,
    message,
    emailed: mail.ok,
  });

  if (!mail.ok) console.error("Contact email failed:", mail.error);
  if (!mail.ok && !recorded) return json({ error: "Message could not be delivered." }, 502);
  return json({ ok: true });
}
