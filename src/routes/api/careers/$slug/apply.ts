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
  type MailAttachment,
} from "@/lib/server/mail";

const MAX_FILE_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXTENSIONS = ["pdf", "doc", "docx"];

const text = (value: unknown, max: number) =>
  (typeof value === "string" ? value : "").trim().slice(0, max);

async function toAttachment(
  value: unknown,
  label: string,
): Promise<{ attachment?: MailAttachment; error?: string }> {
  if (!(value instanceof File) || value.size === 0) return {};
  const extension = value.name.split(".").pop()?.toLowerCase() || "";
  if (!ALLOWED_EXTENSIONS.includes(extension)) {
    return { error: `${label} must be a PDF or Word document.` };
  }
  if (value.size > MAX_FILE_BYTES) return { error: `${label} must be 5 MB or smaller.` };
  const safeName = value.name.replace(/[^\w.\- ]+/g, "_").slice(-120);
  return {
    attachment: {
      filename: safeName,
      content: Buffer.from(await value.arrayBuffer()).toString("base64"),
    },
  };
}

export const Route = createFileRoute("/api/careers/$slug/apply")({
  server: {
    handlers: {
      POST: async ({ request, params }) => {
        if (!isSameOrigin(request)) return json({ error: "Forbidden" }, 403);

        const form = await request.formData().catch(() => null);
        if (!form) return json({ error: "Invalid request" }, 400);

        if (text(form.get("website"), 200)) return json({ ok: true });

        const role =
          text(form.get("jobTitle"), 150) ||
          (/^[a-z0-9-]{1,80}$/i.test(params.slug) ? params.slug : "unknown role");
        const name = text(form.get("name"), 120);
        const email = text(form.get("email"), 200);
        const phone = text(form.get("phone"), 60);
        const note = text(form.get("note"), 5000);

        if (!name || !isEmail(email)) {
          return json({ error: "Please provide your name and a valid email." }, 400);
        }
        if (!(await passesTurnstile(request, text(form.get("cf-turnstile-response"), 4000)))) {
          return json({ error: "Verification failed. Please try again." }, 400);
        }

        const resume = await toAttachment(form.get("resume"), "The CV");
        const coverLetter = await toAttachment(form.get("coverLetter"), "The cover letter");
        const fileError = resume.error || coverLetter.error;
        if (fileError) return json({ error: fileError }, 400);
        if (!resume.attachment) return json({ error: "Please attach your CV." }, 400);

        const attachments = [resume.attachment, coverLetter.attachment].filter(
          (a): a is MailAttachment => Boolean(a),
        );

        const { to, cc } = inboxRecipients();
        const mail = await sendMail({
          to,
          cc,
          replyTo: email,
          subject: `Job application: ${role} — ${name}`,
          attachments,
          html: internalEmail(
            "New job application from the website",
            [
              ["Role", role],
              ["Name", name],
              ["Email", email],
              ["Phone", phone],
              ["Files", attachments.map((a) => a.filename).join(", ")],
            ],
            note,
          ),
        });

        await recordSubmission({
          kind: "application",
          name,
          email,
          phone,
          subject: role,
          message: note,
          attachments: attachments.map((a) => a.filename),
          emailed: mail.ok,
        });

        // The files only travel by email, so a failed email is a failed application.
        if (!mail.ok) {
          console.error("Application email failed:", mail.error);
          return json({ error: "Application could not be delivered." }, 502);
        }
        return json({ ok: true });
      },
    },
  },
});
