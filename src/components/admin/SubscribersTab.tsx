"use client";

import { useState } from "react";
import {
  Users,
  Plus,
  Trash2,
  Search,
  Download,
  Send,
  Mail,
  Check,
  X,
  AlertCircle,
  Clock,
  Sparkles,
  CheckCircle2,
  FileText,
} from "lucide-react";
import type { SubscriberItem, EmailLogItem, CMSData } from "@/lib/cms-db";
import { cmsClient } from "@/lib/cms-db";
import { dispatchAutomatedNotification } from "@/lib/email-service";

interface SubscribersTabProps {
  data: CMSData;
  onRefresh: () => void;
}

export function SubscribersTab({ data, onRefresh }: SubscribersTabProps) {
  const subscribers: SubscriberItem[] = data.subscribers || [];
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "unsubscribed">("all");
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [isComposingBroadcast, setIsComposingBroadcast] = useState(false);
  const [viewingLog, setViewingLog] = useState<EmailLogItem | null>(null);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  // New subscriber form
  const [newEmail, setNewEmail] = useState("");
  const [newName, setNewName] = useState("");

  // Broadcast email composer form
  const [broadcastSubject, setBroadcastSubject] = useState("");
  const [broadcastMessage, setBroadcastMessage] = useState("");
  const [sendingBroadcast, setSendingBroadcast] = useState(false);

  const activeSubscribers = subscribers.filter((s) => s.status === "active");
  const unsubscribedCount = subscribers.filter((s) => s.status === "unsubscribed").length;

  const handleAddSubscriber = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await cmsClient.addSubscriber(newEmail, newName);
      setActionSuccess(
        res.isNew
          ? `Added ${res.subscriber.email} to active subscribers!`
          : `Subscriber ${res.subscriber.email} already exists (status: active).`,
      );
      setNewEmail("");
      setNewName("");
      setIsAddingNew(false);
      onRefresh();
      setTimeout(() => setActionSuccess(null), 4000);
    } catch (err: any) {
      alert(err.message || "Failed to add subscriber");
    }
  };

  const handleToggleStatus = async (sub: SubscriberItem) => {
    const newStatus = sub.status === "active" ? "unsubscribed" : "active";
    await cmsClient.updateSubscriber(sub.id, { status: newStatus });
    onRefresh();
  };

  const handleDeleteSubscriber = async (id: string) => {
    if (!confirm("Are you sure you want to remove this subscriber from the database?")) return;
    await cmsClient.deleteSubscriber(id);
    onRefresh();
  };

  const handleExportCSV = () => {
    const headers = ["ID", "Email", "Name", "Status", "SubscribedAt"];
    const rows = subscribers.map((s) => [
      s.id,
      `"${s.email}"`,
      `"${s.name || ""}"`,
      s.status,
      s.subscribedAt,
    ]);
    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute(
      "download",
      `mashariki_subscribers_${new Date().toISOString().split("T")[0]}.csv`,
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSendBroadcast = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastSubject || !broadcastMessage) {
      alert("Please provide both a subject and message body");
      return;
    }

    setSendingBroadcast(true);
    try {
      const result = await dispatchAutomatedNotification({
        triggerType: "broadcast",
        customSubject: broadcastSubject,
        customMessage: broadcastMessage,
        subscribers: data.subscribers,
      });

      setActionSuccess(
        `Broadcast sent! Dispatched to ${result.recipientCount} subscribers (Status: ${result.status}).`,
      );
      setIsComposingBroadcast(false);
      setBroadcastSubject("");
      setBroadcastMessage("");
      onRefresh();
      setTimeout(() => setActionSuccess(null), 5000);
    } catch (err: any) {
      alert("Failed to send broadcast: " + err.message);
    } finally {
      setSendingBroadcast(false);
    }
  };

  const filteredSubscribers = subscribers.filter((s) => {
    const matchesStatus = statusFilter === "all" || s.status === statusFilter;
    const matchesSearch =
      !searchQuery ||
      s.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (s.name && s.name.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-8">
      {/* Tab Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
            Email Subscribers & Notification Dispatches
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            View public newsletter signups, manage email lists, and review automated dispatch logs.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-800/80 px-3.5 py-2.5 text-xs font-medium text-zinc-200 hover:bg-zinc-800 hover:text-white transition"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={() => setIsComposingBroadcast(true)}
            className="inline-flex items-center gap-2 rounded-xl gradient-emerald px-4 py-2.5 text-xs font-semibold text-white shadow-md transition hover:brightness-110 active:scale-98"
          >
            <Send className="h-3.5 w-3.5" />
            <span>Send Broadcast Email</span>
          </button>
        </div>
      </div>

      {actionSuccess && (
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs text-emerald-300 flex items-center gap-2">
          <Check className="h-4 w-4 text-emerald-400 shrink-0" />
          <span>{actionSuccess}</span>
        </div>
      )}

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
          <span className="text-xs text-zinc-400 font-medium">Total Subscriber Base</span>
          <div className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white">
            {subscribers.length}
          </div>
          <span className="text-[11px] text-zinc-500 mt-1 block">Stored in database</span>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
          <span className="text-xs text-emerald-400 font-medium">Active Email Recipients</span>
          <div className="mt-2 font-display text-2xl sm:text-3xl font-bold text-emerald-400">
            {activeSubscribers.length}
          </div>
          <span className="text-[11px] text-zinc-500 mt-1 block">
            Receive automated articles & career notices
          </span>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
          <span className="text-xs text-zinc-400 font-medium">Automated Dispatches</span>
          <div className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white">
            {data.email_logs?.length || 0}
          </div>
          <span className="text-[11px] text-zinc-500 mt-1 block">Recorded in system logs</span>
        </div>
      </div>

      {/* Broadcast Composer Modal */}
      {isComposingBroadcast && (
        <div className="rounded-3xl border border-emerald-500/30 bg-zinc-900/90 p-6 sm:p-8 shadow-2xl backdrop-blur-xl animate-in fade-in">
          <div className="flex items-center justify-between pb-4 border-b border-zinc-800 mb-6">
            <div className="flex items-center gap-2">
              <Send className="h-4 w-4 text-emerald-400" />
              <h3 className="font-display text-lg font-bold text-white">
                Dispatch Broadcast Announcement to {activeSubscribers.length} Active Subscribers
              </h3>
            </div>
            <button
              onClick={() => setIsComposingBroadcast(false)}
              className="text-zinc-400 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <form onSubmit={handleSendBroadcast} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Email Subject Line *
              </label>
              <input
                type="text"
                required
                value={broadcastSubject}
                onChange={(e) => setBroadcastSubject(e.target.value)}
                placeholder="e.g. 📢 Important Update: Mashariki Life 2026 East Africa Expansion"
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950/60 px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Announcement Message (Formatted HTML / Text) *
              </label>
              <textarea
                required
                rows={5}
                value={broadcastMessage}
                onChange={(e) => setBroadcastMessage(e.target.value)}
                placeholder="Write your announcement to all active clients and community subscribers..."
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950/60 px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 outline-none focus:border-emerald-500"
              />
            </div>

            <div className="rounded-xl border border-zinc-800 bg-zinc-950/50 p-3 text-[11px] text-zinc-400">
              <p>
                <strong>Delivery Notice:</strong> Emails will be delivered from{" "}
                <span className="text-zinc-200">
                  Mashariki Life
                </span>{" "}
                to {activeSubscribers.length} verified subscriber addresses.
              </p>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-zinc-800">
              <button
                type="button"
                onClick={() => setIsComposingBroadcast(false)}
                className="rounded-xl border border-zinc-700 px-4 py-2 text-xs font-medium text-zinc-300 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={sendingBroadcast}
                className="inline-flex items-center gap-2 rounded-xl gradient-emerald px-5 py-2.5 text-xs font-semibold text-white shadow-md transition hover:brightness-110 disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
                <span>{sendingBroadcast ? "Dispatching..." : "Send Announcement Now"}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Manual Add Subscriber Modal / Form */}
      {isAddingNew && (
        <div className="rounded-3xl border border-zinc-800 bg-zinc-900/90 p-6 shadow-2xl backdrop-blur-xl animate-in fade-in">
          <div className="flex items-center justify-between pb-3 border-b border-zinc-800 mb-4">
            <h3 className="font-display text-sm font-semibold text-white">
              Add New Subscriber Manually
            </h3>
            <button
              onClick={() => setIsAddingNew(false)}
              className="text-zinc-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <form onSubmit={handleAddSubscriber} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-medium text-zinc-400 mb-1">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                placeholder="client@example.com"
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs text-white placeholder-zinc-500 focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block text-[11px] font-medium text-zinc-400 mb-1">
                Recipient Name / Organization
              </label>
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Optional name"
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs text-white placeholder-zinc-500 focus:border-emerald-500"
              />
            </div>
            <div className="flex items-end gap-2">
              <button
                type="submit"
                className="w-full rounded-xl gradient-emerald py-2 text-xs font-semibold text-white shadow hover:brightness-110"
              >
                Save Subscriber
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Search, Filter & Add Button Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setStatusFilter("all")}
            className={`rounded-xl px-3 py-1.5 text-xs font-medium transition ${
              statusFilter === "all"
                ? "bg-emerald-500/10 border border-emerald-500/40 text-emerald-400 font-semibold"
                : "border border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-white"
            }`}
          >
            All ({subscribers.length})
          </button>
          <button
            onClick={() => setStatusFilter("active")}
            className={`rounded-xl px-3 py-1.5 text-xs font-medium transition ${
              statusFilter === "active"
                ? "bg-emerald-500/10 border border-emerald-500/40 text-emerald-400 font-semibold"
                : "border border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-white"
            }`}
          >
            Active ({activeSubscribers.length})
          </button>
          <button
            onClick={() => setStatusFilter("unsubscribed")}
            className={`rounded-xl px-3 py-1.5 text-xs font-medium transition ${
              statusFilter === "unsubscribed"
                ? "bg-zinc-800 border border-zinc-700 text-zinc-200 font-semibold"
                : "border border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-white"
            }`}
          >
            Unsubscribed ({unsubscribedCount})
          </button>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search subscribers..."
              className="w-full rounded-xl border border-zinc-800 bg-zinc-900/60 pl-8 pr-3 py-1.5 text-xs text-white placeholder-zinc-500 outline-none focus:border-emerald-500"
            />
          </div>

          <button
            onClick={() => setIsAddingNew(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:bg-zinc-700 hover:text-white transition shrink-0"
          >
            <Plus className="h-3.5 w-3.5 text-emerald-400" />
            <span>Add Subscriber</span>
          </button>
        </div>
      </div>

      {/* Subscribers Table */}
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 overflow-hidden">
        {filteredSubscribers.length === 0 ? (
          <div className="py-12 text-center text-xs text-zinc-500">
            No subscribers match your search filter.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-zinc-800 bg-zinc-950/60 text-zinc-400 font-medium">
                <tr>
                  <th className="py-3 px-4">Email Address</th>
                  <th className="py-3 px-4">Name / Entity</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Subscribed Date</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                {filteredSubscribers.map((sub) => (
                  <tr key={sub.id} className="hover:bg-zinc-800/20 transition">
                    <td className="py-3.5 px-4 font-medium text-white">{sub.email}</td>
                    <td className="py-3.5 px-4 text-zinc-400">{sub.name || "—"}</td>
                    <td className="py-3.5 px-4">
                      <button
                        type="button"
                        onClick={() => handleToggleStatus(sub)}
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold border ${
                          sub.status === "active"
                            ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                            : "bg-zinc-800 border-zinc-700 text-zinc-400"
                        }`}
                      >
                        {sub.status === "active" ? "Active" : "Unsubscribed"}
                      </button>
                    </td>
                    <td className="py-3.5 px-4 text-zinc-400">
                      {new Date(sub.subscribedAt).toLocaleDateString()}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => handleDeleteSubscriber(sub.id)}
                        className="text-zinc-500 hover:text-red-400 p-1"
                        title="Delete subscriber"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Automated Email Dispatch Logs Section */}
      <div className="space-y-4 pt-6 border-t border-zinc-800">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-display text-base font-semibold text-white">
              Automated Notification History & Audit Log
            </h3>
            <p className="text-xs text-zinc-400">
              Audit log of all notifications dispatched when news articles or careers are published.
            </p>
          </div>
          <span className="text-xs text-zinc-400">
            {data.email_logs?.length || 0} total dispatches recorded
          </span>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 overflow-hidden">
          {!data.email_logs || data.email_logs.length === 0 ? (
            <div className="py-12 text-center text-xs text-zinc-500">
              No dispatches recorded yet.
            </div>
          ) : (
            <div className="divide-y divide-zinc-800">
              {data.email_logs.map((log) => (
                <div
                  key={log.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-4 gap-3 hover:bg-zinc-800/30 transition text-xs"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold border ${
                          log.status === "sent"
                            ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                            : log.status === "logged"
                              ? "border-amber-500/30 bg-amber-500/10 text-amber-400"
                              : "border-red-500/30 bg-red-500/10 text-red-400"
                        }`}
                      >
                        {log.status === "sent"
                          ? "✓ Delivered (Resend)"
                          : log.status === "logged"
                            ? "● Logged in Database"
                            : "✕ Delivery Error"}
                      </span>
                      <span className="rounded bg-zinc-800 px-1.5 py-0.5 text-[10px] font-medium text-zinc-300 uppercase">
                        {log.triggerType}
                      </span>
                      <span className="text-[11px] text-zinc-400">
                        {new Date(log.sentAt).toLocaleString()}
                      </span>
                    </div>
                    <h4 className="font-medium text-sm text-white truncate max-w-lg">
                      {log.subject}
                    </h4>
                    <p className="text-[11px] text-zinc-400 line-clamp-1 mt-0.5 max-w-xl">
                      {log.preview}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 self-end sm:self-center shrink-0">
                    <span className="text-zinc-400 text-[11px]">
                      {log.recipientCount} recipients
                    </span>
                    <button
                      type="button"
                      onClick={() => setViewingLog(log)}
                      className="rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1 text-xs text-zinc-300 hover:text-white"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Log Detail Modal */}
      {viewingLog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-lg rounded-3xl border border-zinc-800 bg-zinc-900 p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800 mb-4">
              <h3 className="font-display text-sm font-semibold text-white">
                Dispatch Log Details
              </h3>
              <button
                onClick={() => setViewingLog(null)}
                className="text-zinc-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <span className="text-zinc-400 block mb-0.5">Subject:</span>
                <strong className="text-white block font-medium">{viewingLog.subject}</strong>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <span className="text-zinc-400 block mb-0.5">Dispatched:</span>
                  <span className="text-zinc-200">
                    {new Date(viewingLog.sentAt).toLocaleString()}
                  </span>
                </div>
                <div>
                  <span className="text-zinc-400 block mb-0.5">Delivery Status:</span>
                  <span className="capitalize text-emerald-400 font-semibold">
                    {viewingLog.status}
                  </span>
                </div>
              </div>
              <div>
                <span className="text-zinc-400 block mb-0.5">
                  Recipient List ({viewingLog.recipientCount}):
                </span>
                <div className="max-h-24 overflow-y-auto rounded-xl border border-zinc-800 bg-zinc-950 p-2 font-mono text-[11px] text-zinc-300">
                  {viewingLog.recipients?.join(", ")}
                </div>
              </div>
              <div>
                <span className="text-zinc-400 block mb-0.5">Body Preview:</span>
                <p className="rounded-xl border border-zinc-800 bg-zinc-950 p-3 text-zinc-300">
                  {viewingLog.preview}
                </p>
              </div>
              {viewingLog.error && (
                <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-2.5 text-red-300 text-[11px]">
                  <strong>Error details:</strong> {viewingLog.error}
                </div>
              )}
            </div>

            <div className="mt-5 pt-3 border-t border-zinc-800 text-right">
              <button
                type="button"
                onClick={() => setViewingLog(null)}
                className="rounded-xl gradient-emerald px-4 py-1.5 text-xs font-semibold text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
