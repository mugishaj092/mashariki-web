// Server-only helpers for the /api routes. Secrets are read from the Worker
// environment (Cloudflare "Variables and Secrets"), never from NEXT_PUBLIC_* variables.

export function serverEnv(name: string): string {
  return (typeof process !== "undefined" ? process.env?.[name] : "") || "";
}

export const supabaseUrl = () =>
  serverEnv("SUPABASE_URL") || process.env.NEXT_PUBLIC_SUPABASE_URL || "";
export const supabaseAnonKey = () =>
  serverEnv("SUPABASE_ANON_KEY") || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

const DEFAULT_TO = "thindacoltd@gmail.com";
const DEFAULT_CC = "info@masharikilife.com";
const DEFAULT_FROM = "Mashariki Life Website <website@masharikilife.com>";

const list = (value: string) =>
  value
    .split(",")
    .map((v) => v.trim())
    .filter(Boolean);

/** Where website messages are delivered: main inbox plus the backup address. */
export function inboxRecipients(): { to: string[]; cc: string[] } {
  const to = list(serverEnv("CONTACT_TO") || DEFAULT_TO);
  const cc = list(serverEnv("CONTACT_CC") || DEFAULT_CC).filter((a) => !to.includes(a));
  return { to, cc };
}

export const mailFrom = () => serverEnv("MAIL_FROM") || DEFAULT_FROM;

export function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export const json = (body: unknown, status = 200) => Response.json(body, { status });

export const isEmail = (value: string) =>
  value.length <= 200 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export interface MailAttachment {
  filename: string;
  content: string; // base64
}

export async function sendMail(mail: {
  to: string[];
  cc?: string[];
  subject: string;
  html: string;
  replyTo?: string;
  attachments?: MailAttachment[];
}): Promise<{ ok: boolean; error?: string }> {
  const apiKey = serverEnv("RESEND_API_KEY");
  if (!apiKey) return { ok: false, error: "Email is not configured (RESEND_API_KEY missing)" };
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: mailFrom(),
        to: mail.to,
        cc: mail.cc?.length ? mail.cc : undefined,
        subject: mail.subject,
        html: mail.html,
        reply_to: mail.replyTo,
        attachments: mail.attachments?.length ? mail.attachments : undefined,
      }),
    });
    if (!res.ok) {
      const body = (await res.json().catch(() => ({}))) as { message?: string };
      return { ok: false, error: body.message || `Resend HTTP ${res.status}` };
    }
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Network error" };
  }
}

/** One separate email per recipient, so subscribers never see each other's addresses. */
export async function sendMailToEach(mail: {
  recipients: string[];
  subject: string;
  html: string;
}): Promise<{ sent: number; error?: string }> {
  const apiKey = serverEnv("RESEND_API_KEY");
  if (!apiKey) return { sent: 0, error: "Email is not configured (RESEND_API_KEY missing)" };
  let sent = 0;
  for (let i = 0; i < mail.recipients.length; i += 100) {
    const batch = mail.recipients.slice(i, i + 100);
    try {
      const res = await fetch("https://api.resend.com/emails/batch", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify(
          batch.map((to) => ({ from: mailFrom(), to: [to], subject: mail.subject, html: mail.html })),
        ),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { message?: string };
        return { sent, error: body.message || `Resend HTTP ${res.status}` };
      }
      sent += batch.length;
    } catch (err) {
      return { sent, error: err instanceof Error ? err.message : "Network error" };
    }
  }
  return { sent };
}

/** Browsers send Origin on form posts; reject posts coming from other websites. */
export function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    const host = request.headers.get("host") || new URL(request.url).host;
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/** Cloudflare Turnstile check. Skipped until TURNSTILE_SECRET_KEY is set. */
export async function passesTurnstile(request: Request, token: string): Promise<boolean> {
  const secret = serverEnv("TURNSTILE_SECRET_KEY");
  if (!secret) return true;
  if (!token) return false;
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        secret,
        response: token,
        remoteip: request.headers.get("cf-connecting-ip") || undefined,
      }),
    });
    const body = (await res.json()) as { success?: boolean };
    return body.success === true;
  } catch {
    return false;
  }
}

/** Returns the caller's Supabase access token if they are an allow-listed admin. */
export async function adminToken(request: Request): Promise<string | null> {
  const token = (request.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  const url = supabaseUrl();
  const anon = supabaseAnonKey();
  if (!token || !url || !anon) return null;
  try {
    const res = await fetch(`${url}/rest/v1/rpc/is_cms_admin`, {
      method: "POST",
      headers: { apikey: anon, Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: "{}",
    });
    return res.ok && (await res.json()) === true ? token : null;
  } catch {
    return null;
  }
}

/** Keeps a backup record of a submission. Needs SUPABASE_SERVICE_ROLE_KEY; skipped without it. */
export async function recordSubmission(row: {
  kind: "contact" | "application";
  name: string;
  email: string;
  phone?: string;
  company?: string;
  subject?: string;
  message?: string;
  attachments?: string[];
  emailed: boolean;
}): Promise<boolean> {
  const url = supabaseUrl();
  const serviceKey = serverEnv("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !serviceKey) return false;
  try {
    const res = await fetch(`${url}/rest/v1/form_submissions`, {
      method: "POST",
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify(row),
    });
    return res.ok;
  } catch {
    return false;
  }
}

const cell = "padding:8px 12px;border-bottom:1px solid #e5e7eb;font-size:14px;";

/** Plain, readable layout for internal notification emails. */
export function internalEmail(title: string, rows: [string, string][], body?: string): string {
  const table = rows
    .filter(([, value]) => value)
    .map(
      ([label, value]) =>
        `<tr><td style="${cell}color:#6b7280;white-space:nowrap;">${escapeHtml(label)}</td><td style="${cell}color:#111827;">${escapeHtml(value)}</td></tr>`,
    )
    .join("");
  const message = body
    ? `<div style="margin-top:16px;padding:16px;background:#f9fafb;border-left:3px solid #10b981;font-size:14px;line-height:1.6;color:#111827;white-space:pre-wrap;">${escapeHtml(body)}</div>`
    : "";
  return `<div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:0 auto;padding:24px;">
<h2 style="margin:0 0 16px;font-size:18px;color:#065f46;">${escapeHtml(title)}</h2>
<table style="border-collapse:collapse;width:100%;">${table}</table>${message}
<p style="margin-top:24px;font-size:12px;color:#9ca3af;">Sent automatically by the Mashariki Life website.</p>
</div>`;
}
