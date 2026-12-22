import {
  inboxRecipients,
  internalEmail,
  isSameOrigin,
  json,
  passesTurnstile,
  recordSubmission,
  sendMail,
  serverEnv,
} from "@/lib/server/mail";

// The LED / rental inbox. Same address the contact form uses for "LED screen rental".
const LED_INBOX = "masharikigroove@gmail.com";

const text = (value: unknown, max: number) =>
  String(value ?? "")
    .trim()
    .slice(0, max);

// Rental and purchase requests from the /led-displays quote form.
export async function POST(request: Request) {
  if (!isSameOrigin(request)) return json({ error: "Forbidden" }, 403);

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return json({ error: "Invalid request" }, 400);
  if (text(body.website, 200)) return json({ ok: true });

  const mode = body.mode === "buy" ? "Buy" : "Rent";
  const type = text(body.type, 80);
  const date = text(body.date, 20);
  const venue = text(body.venue, 20);
  const location = text(body.location, 200);
  const size = text(body.size, 100);
  const audience = text(body.audience, 100);
  const name = text(body.name, 120);
  const phone = text(body.phone, 40);
  const details = text(body.details, 3000);
  const product = text(body.product, 200);

  const digits = phone.replace(/\D/g, "");
  if (!name || digits.length < 9 || !type || !venue) {
    return json({ error: "Please complete the required fields." }, 400);
  }
  if (!(await passesTurnstile(request, text(body.turnstileToken, 4000)))) {
    return json({ error: "Verification failed. Please try again." }, 400);
  }

  const main = inboxRecipients();
  const to = (serverEnv("LED_TO") || LED_INBOX)
    .split(",")
    .map((v) => v.trim())
    .filter(Boolean);
  const cc = main.to.concat(main.cc).filter((a) => !to.includes(a));

  const rows: [string, string][] = [
    ["Request", `${mode} a screen`],
    [mode === "Rent" ? "Event type" : "Use", type],
    ["Event date", date],
    ["Venue", venue],
    ["Location", location],
    ["Screen size", size],
    ["Audience size", audience],
    ["Product", product],
    ["Name", name],
    ["Phone / WhatsApp", phone],
  ];

  const mail = await sendMail({
    to,
    cc,
    subject: `LED ${mode.toLowerCase()} request: ${type} (${venue}) — ${name}`,
    html: internalEmail(
      "New LED screen request from the website",
      rows.filter(([, v]) => v),
      details,
    ),
  });

  const recorded = await recordSubmission({
    kind: "contact",
    name,
    email: "",
    phone,
    subject: `LED ${mode.toLowerCase()}: ${type}`,
    message: [...rows.map(([k, v]) => `${k}: ${v}`), details].filter(Boolean).join("\n"),
    emailed: mail.ok,
  });

  if (!mail.ok) console.error("LED quote email failed:", mail.error);
  if (!mail.ok && !recorded) return json({ error: "Request could not be delivered." }, 502);
  return json({ ok: true });
}
