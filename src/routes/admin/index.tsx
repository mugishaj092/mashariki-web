import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect, useCallback } from "react";
import { AdminAuthGuard } from "@/components/admin/AdminAuthGuard";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { OverviewTab } from "@/components/admin/OverviewTab";
import { HeroManagerTab } from "@/components/admin/HeroManagerTab";
import { NewsManagerTab } from "@/components/admin/NewsManagerTab";
import { CareersManagerTab } from "@/components/admin/CareersManagerTab";
import { ProductsManagerTab } from "@/components/admin/ProductsManagerTab";
import { SubscribersTab } from "@/components/admin/SubscribersTab";
import { SettingsTab } from "@/components/admin/SettingsTab";
import { CMS_SYNC_ERROR_EVENT, cmsClient, loadCMSData, type CMSData } from "@/lib/cms-db";
import {
  LayoutDashboard,
  Image as ImageIcon,
  Newspaper,
  Briefcase,
  Package,
  Users,
  Settings,
  BarChart3,
} from "lucide-react";
import { ActivityTab } from "@/components/admin/ActivityTab";

export const Route = createFileRoute("/admin/")({
  head: () => ({
    meta: [
      { title: "Admin Console & CMS — Mashariki Life" },
      { name: "description", content: "Mashariki Life Group Administration & Content Management" },
    ],
  }),
  component: AdminDashboardPage,
});

function AdminDashboardPage() {
  return (
    <AdminAuthGuard>
      <AdminDashboardContent />
    </AdminAuthGuard>
  );
}

const TABS = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "hero", label: "Hero Images", icon: ImageIcon },
  { id: "news", label: "News & Media", icon: Newspaper },
  { id: "careers", label: "Careers", icon: Briefcase },
  { id: "products", label: "Products & Solutions", icon: Package },
  { id: "subscribers", label: "Subscribers & Emails", icon: Users },
  { id: "activity", label: "Visitor Activity", icon: BarChart3 },
  { id: "settings", label: "Settings", icon: Settings },
];

function AdminDashboardContent() {
  const [activeTab, setActiveTab] = useState("overview");
  const [cmsData, setCmsData] = useState<CMSData>(() => loadCMSData());

  const refreshData = useCallback(() => {
    setCmsData(loadCMSData());
  }, []);

  // Load the real content, subscribers and email log from Supabase into this browser.
  useEffect(() => {
    cmsClient.pullFromSupabase();
  }, []);

  // A change that did not reach Supabase is only visible in this browser: say so clearly.
  const [syncError, setSyncError] = useState<string | null>(null);
  useEffect(() => {
    const onError = (e: Event) => {
      const { label, message } = (e as CustomEvent<{ label: string; message: string }>).detail;
      setSyncError(`${label}: ${message}`);
    };
    window.addEventListener(CMS_SYNC_ERROR_EVENT, onError);
    return () => window.removeEventListener(CMS_SYNC_ERROR_EVENT, onError);
  }, []);

  useEffect(() => {
    const handleCmsChange = (e: any) => {
      if (e.detail) setCmsData(e.detail);
      else setCmsData(loadCMSData());
    };
    window.addEventListener("mashariki_cms_change", handleCmsChange);
    return () => window.removeEventListener("mashariki_cms_change", handleCmsChange);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
      <AdminHeader
        activeTab={activeTab}
        onTabChange={setActiveTab}
        subscriberCount={cmsData.subscribers.filter((s) => s.status === "active").length}
      />

      {syncError && (
        <div role="alert" className="border-b border-red-500/40 bg-red-500/15">
          <div className="mx-auto flex max-w-7xl flex-wrap items-start justify-between gap-3 px-4 py-3 text-sm text-red-200 sm:px-6 lg:px-8">
            <p>
              <strong className="text-red-100">Not published.</strong> Your last change was saved in this
              browser only, so visitors will not see it ({syncError}). Sign in again, then use Settings →
              “Upload Content to Supabase”.
            </p>
            <button
              type="button"
              onClick={() => setSyncError(null)}
              className="rounded-lg border border-red-400/40 px-3 py-1 text-xs font-semibold text-red-100 hover:bg-red-500/20"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      <div className="mx-auto flex-1 w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        {/* Navigation Tabs Bar */}
        <div className="mb-8 border-b border-zinc-800 pb-2">
          <nav className="flex space-x-1 sm:space-x-2 overflow-x-auto pb-2 scrollbar-none">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium transition shrink-0 ${
                    isActive
                      ? "bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-semibold shadow-sm"
                      : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
                  }`}
                >
                  <Icon className={`h-4 w-4 ${isActive ? "text-emerald-400" : "text-zinc-500"}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Tab Content Display */}
        <main className="pb-16">
          {activeTab === "overview" && (
            <OverviewTab data={cmsData} onNavigateTab={setActiveTab} />
          )}
          {activeTab === "hero" && (
            <HeroManagerTab data={cmsData} onRefresh={refreshData} />
          )}
          {activeTab === "news" && (
            <NewsManagerTab data={cmsData} onRefresh={refreshData} />
          )}
          {activeTab === "careers" && (
            <CareersManagerTab data={cmsData} onRefresh={refreshData} />
          )}
          {activeTab === "products" && (
            <ProductsManagerTab data={cmsData} onRefresh={refreshData} />
          )}
          {activeTab === "subscribers" && (
            <SubscribersTab data={cmsData} onRefresh={refreshData} />
          )}
          {activeTab === "activity" && <ActivityTab />}
          {activeTab === "settings" && (
            <SettingsTab data={cmsData} onRefresh={refreshData} />
          )}
        </main>
      </div>
    </div>
  );
}
