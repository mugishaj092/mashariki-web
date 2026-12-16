"use client";

import { useEffect, useState } from "react";
import { BarChart3, Check, Eye, Inbox, Mail, Package, Users } from "lucide-react";
import { getSupabase } from "@/lib/supabase";
import { getAdminAccessToken } from "@/lib/auth";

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
type Submission = {
  id: string;
  kind: "contact" | "application";
  name: string | null;
  email: string | null;
  phone: string | null;
  subject: string | null;
  emailed: boolean;
  created_at: string;
};

const ACTION_NAMES: Record<string, string> = {
  whatsapp_click: "WhatsApp click",
  form_submit: "Form sent",
};

function RankedList({ title, icon: Icon, rows }: { title: string; icon: typeof Eye; rows: [string, number][] }) {
  const max = Math.max(1, ...rows.map(([, total]) => total));
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
      <div className="flex items-center gap-2 text-white font-medium text-sm border-b border-zinc-800 pb-3">
        <Icon className="h-4 w-4 text-emerald-400" />
        <span>{title}</span>
      </div>
      {rows.length === 0 ? (
        <p className="pt-4 text-xs text-zinc-400">No activity recorded in this period.</p>
      ) : (
        <ul className="pt-3 space-y-2">
          {rows.map(([name, total]) => (
            <li key={name} className="text-xs">
              <div className="flex items-center justify-between gap-3">
                <span className="truncate text-zinc-200">{name}</span>
                <span className="font-semibold text-white">{total}</span>
              </div>
              <div className="mt-1 h-1 rounded-full bg-zinc-800">
                <div
                  className="h-1 rounded-full bg-emerald-500"
                  style={{ width: `${(total / max) * 100}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function ActivityTab() {
  const [days, setDays] = useState(7);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase) {
      setError("Supabase is not connected, so no activity is being recorded.");
      return;
    }
    let active = true;
    setError("");
    supabase.rpc("analytics_summary", { days }).then(({ data, error: rpcError }) => {
      if (!active) return;
      if (rpcError) setError(`Could not load activity: ${rpcError.message}`);
      else setSummary(data as Summary);
    });
    supabase
      .from("form_submissions")
      .select("id, kind, name, email, phone, subject, emailed, created_at")
      .order("created_at", { ascending: false })
      .limit(20)
      .then(({ data }) => {
        if (active && data) setSubmissions(data as Submission[]);
      });
    return () => {
      active = false;
    };
  }, [days]);

  const handleEmailReport = async () => {
    setSending(true);
    setNotice("");
    try {
      const token = await getAdminAccessToken();
      const res = await fetch("/api/report", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ days }),
      });
      const body = await res.json().catch(() => ({}));
      setNotice(
        res.ok
          ? `Report emailed to ${(body.sentTo || []).join(", ")}.`
          : `Report was not sent: ${body.error || res.status}`,
      );
    } catch (err: any) {
      setNotice("Report was not sent: " + err.message);
    } finally {
      setSending(false);
    }
  };

  const formTotal = (kind: string) => summary?.forms.find((f) => f.kind === kind)?.total ?? 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-white">Visitor Activity</h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Anonymous counts of what visitors do on the site. No names or IP addresses are stored.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {[7, 30, 90].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDays(d)}
              className={`rounded-xl px-3 py-1.5 text-xs font-medium transition ${
                days === d
                  ? "bg-emerald-500/10 border border-emerald-500/30 text-emerald-400"
                  : "border border-zinc-800 text-zinc-400 hover:text-white"
              }`}
            >
              {d} days
            </button>
          ))}
          <button
            type="button"
            disabled={sending || !summary}
            onClick={handleEmailReport}
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-800 px-4 py-1.5 text-xs font-medium text-zinc-200 hover:text-white transition disabled:opacity-50"
          >
            <Mail className="h-3.5 w-3.5 text-emerald-400" />
            <span>{sending ? "Sending..." : "Email me this report"}</span>
          </button>
        </div>
      </div>

      {notice && (
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs text-emerald-300 flex items-center gap-2">
          <Check className="h-4 w-4 text-emerald-400 shrink-0" />
          <span>{notice}</span>
        </div>
      )}
      {error && (
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-300">
          {error}
        </div>
      )}

      {summary && (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {(
              [
                ["Page views", summary.page_views, Eye],
                ["Visitors (accepted cookies)", summary.visitors, Users],
                ["Contact & quote messages", formTotal("contact"), Inbox],
                ["Job applications", formTotal("application"), Inbox],
              ] as const
            ).map(([label, value, Icon]) => (
              <div key={label} className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
                <Icon className="h-4 w-4 text-emerald-400" />
                <p className="mt-3 font-display text-2xl font-bold text-white">{value}</p>
                <p className="text-[11px] text-zinc-400">{label}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            <RankedList
              title="Most visited products"
              icon={Package}
              rows={summary.top_products.map((r) => [r.label || "(unnamed)", r.total])}
            />
            <RankedList
              title="Most visited pages"
              icon={Eye}
              rows={summary.top_pages.map((r) => [r.path || "/", r.total])}
            />
            <RankedList
              title="Visitor actions"
              icon={BarChart3}
              rows={summary.actions.map((r) => [
                `${ACTION_NAMES[r.event || ""] || r.event}${r.label ? ` — ${r.label}` : ""}`,
                r.total,
              ])}
            />
          </div>
        </>
      )}

      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
        <div className="flex items-center gap-2 text-white font-medium text-sm border-b border-zinc-800 pb-3">
          <Inbox className="h-4 w-4 text-emerald-400" />
          <span>Latest messages and applications</span>
        </div>
        {submissions.length === 0 ? (
          <p className="pt-4 text-xs text-zinc-400">
            Nothing recorded yet. Full messages and attached files arrive by email.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="mt-2 w-full text-left text-xs">
              <thead className="text-zinc-400">
                <tr>
                  <th className="py-2 pr-4 font-medium">Date</th>
                  <th className="py-2 pr-4 font-medium">Type</th>
                  <th className="py-2 pr-4 font-medium">From</th>
                  <th className="py-2 pr-4 font-medium">About</th>
                  <th className="py-2 font-medium">Email delivered</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800 text-zinc-200">
                {submissions.map((s) => (
                  <tr key={s.id}>
                    <td className="py-2 pr-4 whitespace-nowrap text-zinc-400">
                      {new Date(s.created_at).toLocaleString()}
                    </td>
                    <td className="py-2 pr-4">{s.kind === "application" ? "Application" : "Message"}</td>
                    <td className="py-2 pr-4">
                      {s.name}
                      <span className="block text-zinc-400">{s.email || s.phone}</span>
                    </td>
                    <td className="py-2 pr-4">{s.subject}</td>
                    <td className={`py-2 ${s.emailed ? "text-emerald-400" : "text-red-400"}`}>
                      {s.emailed ? "Yes" : "No — follow up"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
