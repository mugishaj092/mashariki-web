import { createFileRoute } from "@tanstack/react-router";
import {
  inboxRecipients,
  internalEmail,
  isEmail,
  isSameOrigin,
  json,
  recordSubmission,
  sendMail,
} from "@/lib/server/mail";

const text = (value: unknown, max: number) => String(value ?? "").trim().slice(0, max);

// Product quote requests from the Products page inquiry dialog.
export const Route = createFileRoute("/api/quote")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        if (!isSameOrigin(request)) return json({ error: "Forbidden" }, 403);

        const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
        if (!body) return json({ error: "Invalid request" }, 400);
        if (text(body.website, 200)) return json({ ok: true });

        const name = text(body.name, 120);
        const contact = text(body.contact, 200);
        const product = text(body.product, 200);
        const details = text(body.details, 3000);

        if (!name || contact.length < 6 || !product) {
          return json({ error: "Please provide your name and a phone number or email." }, 400);
        }

        const { to, cc } = inboxRecipients();
        const mail = await sendMail({
          to,
          cc,
          replyTo: isEmail(contact) ? contact : undefined,
          subject: `Quote request: ${product} — ${name}`,
          html: internalEmail(
            "New product quote request from the website",
            [
              ["Product", product],
              ["Name / company", name],
              ["Phone / email", contact],
            ],
            details,
          ),
        });

        const recorded = await recordSubmission({
          kind: "contact",
          name,
          email: isEmail(contact) ? contact : "",
          phone: isEmail(contact) ? "" : contact,
          subject: `Quote: ${product}`,
          message: details,
          emailed: mail.ok,
        });

        if (!mail.ok) console.error("Quote email failed:", mail.error);
        if (!mail.ok && !recorded) return json({ error: "Request could not be delivered." }, 502);
        return json({ ok: true });
      },
    },
  },
});
