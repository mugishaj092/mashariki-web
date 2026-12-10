import { createFileRoute } from "@tanstack/react-router";
import { adminToken, isEmail, isSameOrigin, json, sendMailToEach } from "@/lib/server/mail";

// Newsletter / announcement sending for signed-in admins. The Resend key stays on the server.
export const Route = createFileRoute("/api/admin/send-email")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        if (!isSameOrigin(request)) return json({ error: "Forbidden" }, 403);
        if (!(await adminToken(request))) return json({ error: "Not authorized" }, 401);

        const body = (await request.json().catch(() => null)) as {
          subject?: unknown;
          html?: unknown;
          recipients?: unknown;
        } | null;
        const subject = typeof body?.subject === "string" ? body.subject.trim().slice(0, 200) : "";
        const html = typeof body?.html === "string" ? body.html : "";
        const recipients = Array.isArray(body?.recipients)
          ? [...new Set(body.recipients.filter((r): r is string => typeof r === "string" && isEmail(r)))]
          : [];

        if (!subject || !html || recipients.length === 0) {
          return json({ error: "Subject, content and at least one recipient are required." }, 400);
        }
        if (recipients.length > 2000) return json({ error: "Too many recipients." }, 400);

        const result = await sendMailToEach({ recipients, subject, html });
        if (result.error) return json({ sent: result.sent, error: result.error }, 502);
        return json({ sent: result.sent });
      },
    },
  },
});
