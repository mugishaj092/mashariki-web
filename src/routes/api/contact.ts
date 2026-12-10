import { createFileRoute } from "@tanstack/react-router";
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

const text = (value: unknown, max: number) => String(value ?? "").trim().slice(0, max);

export const Route = createFileRoute("/api/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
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

        const { to, cc } = inboxRecipients();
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
      },
    },
  },
});
