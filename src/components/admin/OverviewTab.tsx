import {
  Newspaper,
  Briefcase,
  Package,
  Users,
  Image as ImageIcon,
  Send,
  ArrowRight,
  Database,
  Sparkles,
  Mail,
  CheckCircle2,
  Clock,
  ExternalLink,
} from "lucide-react";
import type { CMSData } from "@/lib/cms-db";
import { Link } from "@tanstack/react-router";

interface OverviewTabProps {
  data: CMSData;
  onNavigateTab: (tab: string) => void;
}

export function OverviewTab({ data, onNavigateTab }: OverviewTabProps) {
  const publishedNewsCount = data.news.filter((n) => n.published).length;
  const publishedJobsCount = data.careers.filter((c) => c.published).length;
  const activeProductsCount = data.products.filter((p) => p.published).length;
  const activeSubscribersCount = data.subscribers.filter((s) => s.status === "active").length;
  const activeHeroSlidesCount = data.settings.hero_slides?.filter((s) => s.active).length || 0;

  const STATS = [
    {
      title: "News Articles",
      value: publishedNewsCount,
      total: data.news.length,
      unit: "articles",
      tab: "news",
      icon: Newspaper,
      color: "emerald",
      bg: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    },
    {
      title: "Open Careers",
      value: publishedJobsCount,
      total: data.careers.length,
      unit: "positions",
      tab: "careers",
      icon: Briefcase,
      color: "amber",
      bg: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    },
    {
      title: "Equipment & Products",
      value: activeProductsCount,
      total: data.products.length,
      unit: "items",
      tab: "products",
      icon: Package,
      color: "blue",
      bg: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    },
    {
      title: "Active Subscribers",
      value: activeSubscribersCount,
      total: data.subscribers.length,
      unit: "recipients",
      tab: "subscribers",
      icon: Users,
      color: "purple",
      bg: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-gradient-to-r from-zinc-900 via-zinc-900/90 to-emerald-950/40 p-6 sm:p-8">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400 mb-3">
            <Sparkles className="h-3.5 w-3.5 text-gold" />
            <span>Mashariki Life Group Head Office • Kigali</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Central Administrative Dashboard
          </h2>
          <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
            Manage public website hero backgrounds, publish breaking news, post engineering career
            vacancies, manage showroom solutions, and dispatch automated subscriber notifications.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              onClick={() => onNavigateTab("news")}
              className="inline-flex items-center gap-2 rounded-xl gradient-emerald px-4 py-2.5 text-xs font-semibold text-white shadow-md transition hover:brightness-110"
            >
              <span>+ Publish New Article</span>
            </button>
            <button
              onClick={() => onNavigateTab("hero")}
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-800/60 px-4 py-2.5 text-xs font-semibold text-zinc-200 transition hover:bg-zinc-800 hover:text-white"
            >
              <ImageIcon className="h-3.5 w-3.5 text-emerald-400" />
              <span>Update Hero Images</span>
            </button>
            <button
              onClick={() => onNavigateTab("subscribers")}
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-800/60 px-4 py-2.5 text-xs font-semibold text-zinc-200 transition hover:bg-zinc-800 hover:text-white"
            >
              <Send className="h-3.5 w-3.5 text-amber-400" />
              <span>Broadcast Email</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.title}
              onClick={() => onNavigateTab(stat.tab)}
              className="group cursor-pointer rounded-2xl border border-zinc-800/80 bg-zinc-900/60 p-5 shadow-sm transition hover:border-zinc-700 hover:bg-zinc-900"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-zinc-400">{stat.title}</span>
                <div className={`grid h-8 w-8 place-items-center rounded-xl border ${stat.bg}`}>
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="font-display text-3xl font-bold text-white tracking-tight">
                  {stat.value}
                </span>
                <span className="text-xs text-zinc-400">
                  / {stat.total} {stat.unit}
                </span>
              </div>
              <div className="mt-4 flex items-center justify-between pt-3 border-t border-zinc-800/60 text-xs font-medium text-emerald-400 group-hover:text-emerald-300">
                <span>Manage {stat.title.toLowerCase()}</span>
                <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Two columns: Quick Actions & Recent Email Dispatch Logs */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left 2 Cols: Content Overview & Quick Navigation */}
        <div className="space-y-6 lg:col-span-2">
          {/* Hero Banner Status */}
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <ImageIcon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-white">
                    Homepage Hero Background Carousel
                  </h3>
                  <p className="text-xs text-zinc-400">
                    {activeHeroSlidesCount} active slides rotating on public home page
                  </p>
                </div>
              </div>
              <button
                onClick={() => onNavigateTab("hero")}
                className="rounded-xl border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-xs font-medium text-white hover:bg-zinc-700 transition"
              >
                Configure Slides
              </button>
            </div>

            {/* Thumbnail preview strip */}
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {(data.settings.hero_slides || []).slice(0, 4).map((slide, i) => (
                <div
                  key={slide.id}
                  className="group relative aspect-video overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950"
                >
                  <img
                    src={slide.src}
                    alt={slide.alt}
                    className="h-full w-full object-cover transition group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-2 flex flex-col justify-end">
                    <span className="text-[10px] font-semibold text-white truncate">
                      {slide.title || `Slide ${i + 1}`}
                    </span>
                    <span className="text-[9px] text-zinc-400">
                      {slide.active ? "● Live on site" : "○ Inactive"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick CMS Feature Directory */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div
              onClick={() => onNavigateTab("news")}
              className="cursor-pointer rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5 hover:border-zinc-700 hover:bg-zinc-900/70 transition"
            >
              <div className="flex items-center gap-2 text-emerald-400 mb-2">
                <Newspaper className="h-4 w-4" />
                <h4 className="text-sm font-semibold text-white">News CMS</h4>
              </div>
              <p className="text-xs text-zinc-400 mb-3">
                Publish press releases with automated subscriber email dispatch.
              </p>
              <span className="text-xs font-medium text-emerald-400">Open Manager →</span>
            </div>

            <div
              onClick={() => onNavigateTab("careers")}
              className="cursor-pointer rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5 hover:border-zinc-700 hover:bg-zinc-900/70 transition"
            >
              <div className="flex items-center gap-2 text-amber-400 mb-2">
                <Briefcase className="h-4 w-4" />
                <h4 className="text-sm font-semibold text-white">Careers CMS</h4>
              </div>
              <p className="text-xs text-zinc-400 mb-3">
                Manage job vacancies across Rwanda and Great Lakes region.
              </p>
              <span className="text-xs font-medium text-amber-400">Open Manager →</span>
            </div>

            <div
              onClick={() => onNavigateTab("products")}
              className="cursor-pointer rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5 hover:border-zinc-700 hover:bg-zinc-900/70 transition"
            >
              <div className="flex items-center gap-2 text-blue-400 mb-2">
                <Package className="h-4 w-4" />
                <h4 className="text-sm font-semibold text-white">Products CMS</h4>
              </div>
              <p className="text-xs text-zinc-400 mb-3">
                Update LED screens, solar units & vanity showroom solutions.
              </p>
              <span className="text-xs font-medium text-blue-400">Open Manager →</span>
            </div>
          </div>
        </div>

        {/* Right Col: Recent Subscriber Notifications Log */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
              <div className="flex items-center gap-2 text-white font-medium text-sm">
                <Mail className="h-4 w-4 text-emerald-400" />
                <span>Subscriber Notifications</span>
              </div>
              <button
                onClick={() => onNavigateTab("subscribers")}
                className="text-xs text-zinc-400 hover:text-white transition"
              >
                View all ({data.email_logs?.length || 0})
              </button>
            </div>

            <div className="mt-4 space-y-3">
              {!data.email_logs || data.email_logs.length === 0 ? (
                <div className="py-8 text-center text-xs text-zinc-500">
                  No email notifications dispatched yet. Publish a new article or career to trigger
                  an automated notification.
                </div>
              ) : (
                data.email_logs.slice(0, 5).map((log) => (
                  <div
                    key={log.id}
                    className="rounded-xl border border-zinc-800/80 bg-zinc-950/40 p-3 text-xs"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-zinc-200 truncate max-w-[180px]">
                        {log.subject}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          log.status === "sent"
                            ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                            : log.status === "logged"
                              ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                              : "bg-red-500/10 text-red-400 border border-red-500/20"
                        }`}
                      >
                        {log.status === "sent"
                          ? "Sent"
                          : log.status === "logged"
                            ? "Logged"
                            : "Failed"}
                      </span>
                    </div>
                    <p className="text-[11px] text-zinc-400 line-clamp-1 mb-2">{log.preview}</p>
                    <div className="flex items-center justify-between text-[10px] text-zinc-500">
                      <span>{log.recipientCount} subscribers</span>
                      <span>{new Date(log.sentAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-zinc-800">
            <button
              onClick={() => onNavigateTab("subscribers")}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl gradient-emerald px-4 py-2.5 text-xs font-semibold text-white shadow transition hover:brightness-110"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Send Broadcast to All Subscribers</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
