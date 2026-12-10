import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { useAdminAuth } from "@/lib/auth";
import { Lock, Mail, Eye, EyeOff, ShieldCheck, ArrowRight, Loader2, Building2 } from "lucide-react";

export const Route = createFileRoute("/admin/login")({
  head: () => ({
    meta: [
      { title: "Admin Sign In — Mashariki Life CMS" },
      { name: "description", content: "Sign in to manage news, careers, products, and site settings." },
    ],
  }),
  component: AdminLoginPage,
});

function AdminLoginPage() {
  const { isAuthenticated, login, isLoading } = useAdminAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // If already authenticated, redirect to /admin
  useEffect(() => {
    if (isAuthenticated) {
      navigate({ to: "/admin" });
    }
  }, [isAuthenticated, navigate]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMessage("");
    setSubmitting(true);

    try {
      const res = await login(email, password);
      if (!res.success) {
        setErrorMessage(res.error || "Authentication failed");
        setSubmitting(false);
      } else {
        navigate({ to: "/admin" });
      }
    } catch (err: any) {
      setErrorMessage(err.message || "An unexpected error occurred");
      setSubmitting(false);
    }
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-zinc-950 px-4 py-12 text-zinc-100 overflow-hidden">
      {/* Background ambient glowing gradients */}
      <div className="absolute top-1/4 -left-48 h-96 w-96 rounded-full bg-emerald-600/15 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-48 h-96 w-96 rounded-full bg-amber-600/10 blur-3xl pointer-events-none" />

      <div className="relative w-full max-w-md">
        {/* Header branding */}
        <div className="text-center mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 rounded-full border border-zinc-800 bg-zinc-900/60 px-4 py-1.5 text-xs text-zinc-400 hover:text-white transition backdrop-blur mb-4"
          >
            <span>← Back to public website</span>
          </Link>

          <div className="flex justify-center mb-3">
            <div className="relative grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-white shadow-xl shadow-emerald-500/20">
              <Building2 className="h-7 w-7" />
              <div className="absolute -bottom-1 -right-1 grid h-5 w-5 place-items-center rounded-full bg-gold text-black text-[10px] font-bold">
                ✓
              </div>
            </div>
          </div>

          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Mashariki<span className="text-gold"> Life</span> CMS
          </h1>
          <p className="mt-1.5 text-xs sm:text-sm text-zinc-400">
            Enterprise Content Management & Administration
          </p>
        </div>

        {/* Login Card */}
        <div className="rounded-3xl border border-zinc-800/80 bg-zinc-900/80 p-6 sm:p-8 shadow-2xl backdrop-blur-xl">
          <div className="mb-6 flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-2 text-xs text-emerald-300">
            <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" />
            <span>Restricted portal for authorized administrators</span>
          </div>

          {errorMessage && (
            <div className="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 p-3.5 text-xs text-red-300 animate-in fade-in">
              <strong className="block font-semibold mb-0.5">Authentication error:</strong>
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Admin Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
                  <Mail className="h-4 w-4" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@masharikilife.com"
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-950/60 pl-10 pr-4 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
                  <Lock className="h-4 w-4" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-950/60 pl-10 pr-10 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-zinc-500 hover:text-zinc-300"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting || isLoading}
              className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-xl gradient-emerald px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:brightness-110 active:scale-98 disabled:opacity-50"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Verifying credentials...</span>
                </>
              ) : (
                <>
                  <span>Sign In to Admin Dashboard</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

        </div>

        <p className="mt-6 text-center text-xs text-zinc-400">
          Mashariki Life Group • Engineering & Infrastructure Kigali
        </p>
      </div>
    </div>
  );
}
