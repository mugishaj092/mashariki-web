import { createFileRoute } from "@tanstack/react-router";
import {
  adminToken,
  escapeHtml,
  inboxRecipients,
  isSameOrigin,
  json,
  sendMail,
  serverEnv,
  supabaseAnonKey,
  supabaseUrl,
} from "@/lib/server/mail";

type Row = { path?: string; label?: string; event?: string; kind?: string; total: number };
type Summary = {
  days: number;
  page_views: number;
  visitors: number;
  top_pages: Row[];
  top_products: Row[];
  actions: Row[];
  forms: Row[];
};

const ACTION_NAMES: Record<string, string> = {
  whatsapp_click: "WhatsApp button clicks",
  form_submit: "Forms sent",
};

function section(title: string, rows: [string, number][]): string {
  const td = "padding:6px 12px;border-bottom:1px solid #e5e7eb;font-size:14px;";
  const body = rows.length
    ? rows
        .map(
          ([name, total]) =>
            `<tr><td style="${td}">${escapeHtml(name)}</td><td style="${td}text-align:right;font-weight:600;">${total}</td></tr>`,
        )
        .join("")
    : `<tr><td style="${td}color:#9ca3af;">No activity recorded</td></tr>`;
  return `<h3 style="margin:24px 0 8px;font-size:15px;color:#065f46;">${escapeHtml(title)}</h3>
<table style="border-collapse:collapse;width:100%;">${body}</table>`;
}

function reportHtml(s: Summary): string {
  return `<div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:0 auto;padding:24px;color:#111827;">
<h2 style="margin:0;font-size:20px;color:#065f46;">Mashariki Life website activity</h2>
<p style="margin:4px 0 0;font-size:13px;color:#6b7280;">Last ${s.days} days</p>
${section("Overview", [
  ["Page views", s.page_views],
  ["Visitors who accepted cookies", s.visitors],
  ...s.forms.map((f): [string, number] => [
    f.kind === "application" ? "Job applications received" : "Contact messages received",
    f.total,
  ]),
])}
${section("Most visited products", s.top_products.map((r) => [r.label || "(unnamed)", r.total]))}
${section("Most visited pages", s.top_pages.map((r) => [r.path || "/", r.total]))}
${section(
  "Visitor actions",
  s.actions.map((r) => [
    `${ACTION_NAMES[r.event || ""] || r.event}${r.label ? ` — ${r.label}` : ""}`,
    r.total,
  ]),
)}
<p style="margin-top:24px;font-size:12px;color:#9ca3af;">Counts are anonymous: no names, emails or IP addresses are stored.</p>
</div>`;
}

// Emails the activity summary. Called by a signed-in admin ("Email me this report")
// or by the weekly schedule, which authenticates with the REPORT_SECRET header.
export const Route = createFileRoute("/api/report")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        if (!isSameOrigin(request)) return json({ error: "Forbidden" }, 403);

        const secret = serverEnv("REPORT_SECRET");
        const scheduled = Boolean(secret) && request.headers.get("x-report-secret") === secret;
        const token = scheduled ? serverEnv("SUPABASE_SERVICE_ROLE_KEY") : await adminToken(request);
        if (!token) return json({ error: "Not authorized" }, 401);

        const body = (await request.json().catch(() => ({}))) as { days?: unknown };
        const days = Math.min(365, Math.max(1, Number(body?.days) || 7));

        const res = await fetch(`${supabaseUrl()}/rest/v1/rpc/analytics_summary`, {
          method: "POST",
          headers: {
            apikey: scheduled ? token : supabaseAnonKey(),
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ days }),
        });
        if (!res.ok) return json({ error: "Could not read activity data." }, 502);
        const summary = (await res.json()) as Summary;

        const { to, cc } = inboxRecipients();
        const mail = await sendMail({
          to,
          cc,
          subject: `Website activity report — last ${summary.days} days`,
          html: reportHtml(summary),
        });
        if (!mail.ok) return json({ error: mail.error || "Report could not be emailed." }, 502);
        return json({ ok: true, sentTo: [...to, ...cc] });
      },
    },
  },
});
