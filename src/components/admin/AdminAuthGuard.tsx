"use client";

import { useEffect, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAdminAuth } from "@/lib/auth";
import { ShieldAlert, ArrowRight, Loader2 } from "lucide-react";

export function AdminAuthGuard({ children }: { children: ReactNode }) {
  const { isAuthenticated, user, isLoading } = useAdminAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/admin/login");
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-950 text-white">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-emerald" />
          <p className="text-sm font-medium text-zinc-400">
            Verifying administrator authorization...
          </p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-950 p-4 text-white">
        <div className="w-full max-w-md rounded-3xl border border-zinc-800 bg-zinc-900/90 p-8 text-center shadow-2xl backdrop-blur-xl">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <ShieldAlert className="h-8 w-8" />
          </div>
          <h2 className="mt-5 font-display text-2xl font-bold text-white">
            Admin Access Restricted
          </h2>
          <p className="mt-2 text-sm text-zinc-400">
            You must be authenticated with authorized credentials to access the Mashariki Life CMS
            and administrative controls.
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <Link
              href="/admin/login"
              className="inline-flex items-center justify-center gap-2 rounded-xl gradient-emerald px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:brightness-110"
            >
              <span>Go to Admin Sign In</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-xl border border-zinc-800 bg-zinc-800/40 px-5 py-2.5 text-xs font-medium text-zinc-400 hover:text-white transition"
            >
              Return to Public Site
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
