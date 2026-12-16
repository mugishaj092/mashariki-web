"use client";

import Link from "next/link";
import { useAdminAuth } from "@/lib/auth";
import { cmsClient } from "@/lib/cms-db";
import {
  Building2,
  ExternalLink,
  LogOut,
  Database,
  CheckCircle2,
  Shield,
  Layers,
} from "lucide-react";

interface AdminHeaderProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  subscriberCount: number;
}

export function AdminHeader({ activeTab, onTabChange, subscriberCount }: AdminHeaderProps) {
  const { user, logout } = useAdminAuth();
  const supabaseStatus = cmsClient.getSupabaseStatus();

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand / Logo */}
        <div className="flex items-center gap-4">
          <Link href="/admin" className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-white shadow-md shadow-emerald-500/20">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display text-base font-bold text-white">
                  Mashariki<span className="text-gold"> Life</span>
                </span>
                <span className="rounded-full bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 text-[10px] font-semibold text-emerald-400">
                  CMS v2.0
                </span>
              </div>
              <p className="text-[11px] text-zinc-400">Enterprise Admin Console</p>
            </div>
          </Link>

          {/* Cloud DB Status indicator */}
          <div className="hidden lg:flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-900/60 px-3 py-1 text-[11px]">
            <Database className="h-3.5 w-3.5 text-zinc-400" />
            {supabaseStatus.connected ? (
              <span className="text-emerald-400 flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Supabase Connected
              </span>
            ) : (
              <span className="text-zinc-400 flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                Active Local Cloud Cache
              </span>
            )}
          </div>
        </div>

        {/* Right side: public site link, user profile, logout */}
        <div className="flex items-center gap-3">
          <Link
            href="/"
            target="_blank"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900/60 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:border-zinc-700 hover:text-white transition"
          >
            <span>Live Public Site</span>
            <ExternalLink className="h-3.5 w-3.5 text-zinc-400" />
          </Link>

          {/* User pill */}
          <div className="flex items-center gap-2.5 rounded-xl border border-zinc-800 bg-zinc-900/60 px-3 py-1.5">
            <div className="grid h-7 w-7 place-items-center rounded-lg bg-emerald-500/20 text-emerald-400 font-semibold text-xs">
              {user?.email ? user.email[0].toUpperCase() : "A"}
            </div>
            <div className="hidden md:block text-left">
              <span className="block text-xs font-medium text-white truncate max-w-[140px]">
                {user?.name || user?.email}
              </span>
              <span className="block text-[10px] text-zinc-400 capitalize">
                {user?.role || "Administrator"}
              </span>
            </div>
          </div>

          {/* Logout */}
          <button
            type="button"
            onClick={logout}
            title="Sign out of CMS"
            className="grid h-9 w-9 place-items-center rounded-xl border border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-400 transition"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
