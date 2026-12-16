"use client";

import { useState } from "react";
import { Database, Mail, Save, Check, Send, Building, UploadCloud, X } from "lucide-react";
import type { CMSData, SiteSettingsCMS } from "@/lib/cms-db";
import { cmsClient } from "@/lib/cms-db";
import { dispatchAutomatedNotification } from "@/lib/email-service";

interface SettingsTabProps {
  data: CMSData;
  onRefresh: () => void;
}

export function SettingsTab({ data, onRefresh }: SettingsTabProps) {
  const [settings, setSettings] = useState<SiteSettingsCMS>(data.settings || {});
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);
  const [actionFailed, setActionFailed] = useState(false);
  const [testingEmail, setTestingEmail] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [testEmailAddress, setTestEmailAddress] = useState(
    data.settings.admin_notification_email || "",
  );
  const supabaseStatus = cmsClient.getSupabaseStatus();

  // Failures stay on screen until the next action, in red, so they are not missed.
  const notify = (message: string, ms = 5000, failed = false) => {
    setActionSuccess(message);
    setActionFailed(failed);
    if (!failed) setTimeout(() => setActionSuccess(null), ms);
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    await cmsClient.saveSettings(settings);
    onRefresh();
    notify("Settings updated and saved successfully!", 4000);
  };

  const handleTestEmailDispatch = async () => {
    setTestingEmail(true);
    try {
      const result = await dispatchAutomatedNotification({
        triggerType: "test",
        customSubject: "Mashariki Life email delivery test",
        customMessage: `This is a test email sent from the Mashariki Life admin panel at ${new Date().toLocaleString()}.\n\nIf you can read this, email delivery is working.`,
        subscribers: [
          {
            id: "test",
            email: testEmailAddress,
            status: "active",
            subscribedAt: new Date().toISOString(),
          },
        ],
      });

      notify(
        result.status === "sent"
          ? `✓ Test email delivered to ${testEmailAddress}.`
          : `Test email was not sent: ${result.error || "no recipient"}`,
        5000,
        result.status !== "sent",
      );
    } catch (err: any) {
      notify("Test failed: " + err.message, 5000, true);
    } finally {
      setTestingEmail(false);
      onRefresh();
    }
  };

  const handleUploadContent = async () => {
    if (
      !confirm(
        "Upload the news, careers, products and hero slides stored in this browser to Supabase? Items with the same ID in Supabase will be overwritten.",
      )
    )
      return;
    setUploading(true);
    const result = await cmsClient.pushAllToSupabase();
    setUploading(false);
    notify(
      result.ok ? "Content uploaded. Visitors now see this content." : `Upload failed: ${result.error}`,
      6000,
      !result.ok,
    );
  };

  const handleResetData = () => {
    if (
      !confirm(
        "Are you sure you want to reset the content cached in this browser to factory seed data? Any custom items will be overwritten.",
      )
    )
      return;
    cmsClient.resetToInitialData();
    onRefresh();
    notify("Reset to initial factory data completed.", 4000);
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
          System Integrations & Site Settings
        </h2>
        <p className="text-xs sm:text-sm text-zinc-400">
          Email delivery, cloud database status, and showroom details.
        </p>
      </div>

      {actionSuccess && (
        <div
          role={actionFailed ? "alert" : "status"}
          className={`flex items-center gap-2 rounded-xl border p-3.5 text-xs ${
            actionFailed
              ? "border-red-500/40 bg-red-500/10 text-red-300"
              : "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
          }`}
        >
          {actionFailed ? (
            <X className="h-4 w-4 shrink-0 text-red-400" />
          ) : (
            <Check className="h-4 w-4 shrink-0 text-emerald-400" />
          )}
          <span>{actionSuccess}</span>
        </div>
      )}

      <form onSubmit={handleSaveSettings} className="space-y-6">
        {/* Email delivery */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 space-y-4">
          <div className="flex items-center gap-2 text-white font-medium text-sm border-b border-zinc-800 pb-3">
            <Mail className="h-4 w-4 text-emerald-400" />
            <span>Email Delivery</span>
          </div>

          <p className="text-xs text-zinc-400">
            Emails are sent by the website server. The email service key is stored as a server
            secret in the hosting dashboard and is never entered or shown here.
          </p>

          <div className="pt-3 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center gap-3">
            <input
              type="email"
              value={testEmailAddress}
              onChange={(e) => setTestEmailAddress(e.target.value)}
              placeholder="Test recipient email..."
              className="flex-1 rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-white placeholder-zinc-500"
            />
            <button
              type="button"
              disabled={testingEmail || !testEmailAddress}
              onClick={handleTestEmailDispatch}
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-800 px-4 py-2 text-xs font-medium text-zinc-200 hover:text-white transition shrink-0 disabled:opacity-50"
            >
              <Send className="h-3.5 w-3.5 text-emerald-400" />
              <span>{testingEmail ? "Sending Test..." : "Send Test Email"}</span>
            </button>
          </div>
        </div>

        {/* Supabase */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 space-y-4">
          <div className="flex items-center gap-2 text-white font-medium text-sm border-b border-zinc-800 pb-3">
            <Database className="h-4 w-4 text-emerald-400" />
            <span>Supabase Database</span>
          </div>

          <p className="text-xs text-zinc-400">
            {supabaseStatus.connected ? (
              <>
                Connected to <code className="text-zinc-200">{supabaseStatus.url}</code>. Changes you
                save in this panel are stored in Supabase and shown to all visitors.
              </>
            ) : (
              "Not connected. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY, then rebuild the site."
            )}
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-3 border-t border-zinc-800/80">
            <p className="text-[11px] text-zinc-400">
              First-time setup: upload the content currently cached in this browser.
            </p>
            <button
              type="button"
              disabled={uploading || !supabaseStatus.connected}
              onClick={handleUploadContent}
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-800 px-4 py-2 text-xs font-medium text-zinc-200 hover:text-white transition shrink-0 disabled:opacity-50"
            >
              <UploadCloud className="h-3.5 w-3.5 text-emerald-400" />
              <span>{uploading ? "Uploading..." : "Upload Content to Supabase"}</span>
            </button>
          </div>
        </div>

        {/* Showroom */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 space-y-4">
          <div className="flex items-center gap-2 text-white font-medium text-sm border-b border-zinc-800 pb-3">
            <Building className="h-4 w-4 text-emerald-400" />
            <span>Physical Showroom Experience Settings</span>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-300 mb-1.5">
              Physical Showroom Address (Kigali)
            </label>
            <input
              type="text"
              value={settings.showroom_address || ""}
              onChange={(e) => setSettings({ ...settings, showroom_address: e.target.value })}
              placeholder="e.g. Mashariki Life Showroom, KG 7 Ave, Kigali, Rwanda"
              className="w-full rounded-xl border border-zinc-700 bg-zinc-950/60 px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        <div className="flex items-center justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl gradient-emerald px-6 py-3 text-xs font-semibold text-white shadow-md transition hover:brightness-110 active:scale-98"
          >
            <Save className="h-4 w-4" />
            <span>Save Settings</span>
          </button>
        </div>
      </form>

      {/* Danger Zone: Reset Data */}
      <div className="rounded-2xl border border-red-500/20 bg-red-950/10 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h4 className="text-xs font-semibold text-red-300">Reset Content to Factory Defaults</h4>
          <p className="text-[11px] text-zinc-400 mt-0.5">
            Restores the initial news articles, career postings, products, and hero slides in this
            browser only. Supabase is not changed.
          </p>
        </div>
        <button
          type="button"
          onClick={handleResetData}
          className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-2 text-xs font-medium text-red-300 hover:bg-red-500/20 transition self-start sm:self-auto"
        >
          Reset to Initial Seed
        </button>
      </div>
    </div>
  );
}
