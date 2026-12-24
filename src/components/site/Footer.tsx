"use client";

import type React from "react";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n/i18n";
import { MapPin, Check } from "lucide-react";
import { cmsClient } from "@/lib/cms-db";
import { SiteImage } from "@/components/site/SiteImage";

interface SocialItem {
  label: string;
  href: string;
  hoverClasses: string;
  icon: React.ReactElement;
}

const SOCIAL: SocialItem[] = [
  {
    label: "X (Twitter)",
    href: "https://x.com/Thinda_Coltd",
    hoverClasses:
      "hover:border-white/60 hover:bg-white/10 hover:text-white hover:shadow-[0_0_15px_rgba(255,255,255,0.35)]",
    icon: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.451-6.231zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/thinda_co.ltd/",
    hoverClasses:
      "hover:border-pink-500/50 hover:bg-gradient-to-tr hover:from-amber-500/20 hover:via-pink-500/20 hover:to-purple-500/20 hover:text-pink-400 hover:shadow-[0_0_15px_rgba(236,72,153,0.35)]",
    icon: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@thinda.co.ltd?is_from_webapp=1&sender_device=pc",
    hoverClasses:
      "hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:text-cyan-300 hover:shadow-[0_0_15px_rgba(34,211,238,0.35)]",
    icon: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/thinda-co-ltd-677855426",
    hoverClasses:
      "hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-blue-400 hover:shadow-[0_0_15px_rgba(59,130,246,0.35)]",
    icon: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61573469716769",
    hoverClasses:
      "hover:border-sky-500/50 hover:bg-sky-500/10 hover:text-sky-400 hover:shadow-[0_0_15px_rgba(14,165,233,0.35)]",
    icon: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
      </svg>
    ),
  },
  {
    label: "Google Maps",
    href: "https://maps.app.goo.gl/ui2Ue5inixXUDiXMA",
    hoverClasses:
      "hover:border-emerald/60 hover:bg-emerald/15 hover:text-emerald hover:shadow-[0_0_15px_rgba(16,185,129,0.35)]",
    icon: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 0c-4.198 0-8 3.402-8 7.602 0 4.884 7.031 15.402 7.33 15.856.166.248.444.394.743.394.298 0 .577-.146.742-.394.301-.454 7.185-10.972 7.185-15.856 0-4.2-3.802-7.602-8-7.602zm0 11c-1.657 0-3-1.343-3-3s1.343-3 3-3 3 1.343 3 3-1.343 3-3 3z" />
      </svg>
    ),
  },
];

const COLS = [
  {
    titleKey: "footer.group",
    links: [
      { labelKey: "nav.about", to: "/about" },
      { labelKey: "nav.companies", to: "/companies" },
      { labelKey: "nav.careers", to: "/careers" },
      { labelKey: "nav.news", to: "/news" },
    ],
  },
  {
    titleKey: "footer.businesses",
    links: [
      { labelKey: "nav.solutions", to: "/solutions" },
      { labelKey: "nav.led", to: "/led-displays" },
      { labelKey: "nav.products", to: "/products" },
      { labelKey: "nav.projects", to: "/projects" },
      { labelKey: "nav.partners", to: "/partners" },
      { labelKey: "nav.contact", to: "/contact" },
    ],
  },
] as const;

export function Footer({ overlapVideo = false }: { overlapVideo?: boolean }) {
  const { t } = useI18n();
  const [subEmail, setSubEmail] = useState("");
  const [subStatus, setSubStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subEmail || !subEmail.includes("@")) return;
    setSubStatus("sending");
    try {
      await cmsClient.addSubscriber(subEmail);
      setSubStatus("success");
      setSubEmail("");
      setTimeout(() => setSubStatus("idle"), 4000);
    } catch {
      setSubStatus("error");
      setTimeout(() => setSubStatus("idle"), 4000);
    }
  };

  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={
        overlapVideo
          ? "relative z-10 -mt-px min-h-[100svh] border-t border-border/60 bg-background motion-reduce:mt-24 motion-reduce:min-h-0"
          : "mt-24 border-t border-border/60 bg-secondary/40"
      }
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full shadow-elegant">
                <SiteImage
                  sizes="48px"
                  src="/brand-logo.png"
                  alt="Mashariki Life Logo"
                  className="h-full w-full object-contain"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = "/logo.png";
                  }}
                />
              </span>
              <span className="font-display text-lg font-semibold">
                Mashariki<span className="text-gradient-gold"> Life</span> Group
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {t("footer.description")}
            </p>
            <form onSubmit={handleSubscribe} className="mt-6 max-w-sm space-y-2">
              <div className="flex items-center gap-2">
                <input
                  type="email"
                  required
                  value={subEmail}
                  onChange={(e) => setSubEmail(e.target.value)}
                  placeholder={t("footer.emailPlaceholder")}
                  className="h-11 w-0 min-w-0 flex-1 rounded-full border border-border bg-background px-4 text-sm outline-none focus:border-emerald"
                />
                <button
                  type="submit"
                  disabled={subStatus === "sending"}
                  className="h-11 rounded-full gradient-emerald px-5 text-sm font-medium text-primary-foreground shadow-elegant transition hover:opacity-90 disabled:opacity-50"
                >
                  {subStatus === "sending" ? "..." : t("footer.subscribe")}
                </button>
              </div>
              {subStatus === "success" && (
                <p className="text-xs text-emerald flex items-center gap-1.5 animate-in fade-in">
                  <Check className="h-3.5 w-3.5" />
                  <span>{t("footer.subscribeSuccess")}</span>
                </p>
              )}
              {subStatus === "error" && (
                <p className="text-xs text-red-400 animate-in fade-in">
                  {t("footer.subscribeError")}
                </p>
              )}
            </form>
          </div>
          {COLS.map((c) => (
            <div key={c.titleKey}>
              <h4 className="font-display text-sm font-semibold uppercase tracking-widest text-foreground/80">
                {t(c.titleKey)}
              </h4>
              <ul className="mt-4 space-y-3">
                {c.links.map((l) => (
                  <li key={l.labelKey}>
                    <Link
                      href={l.to}
                      className="text-sm text-muted-foreground hover:text-foreground"
                    >
                      {t(l.labelKey)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 grid gap-4 rounded-2xl border border-border/60 bg-background/40 p-6 text-xs leading-6 text-muted-foreground sm:grid-cols-3">
          <p>
            <span className="block font-medium uppercase tracking-widest text-foreground/80">
              {t("footer.registered")}
            </span>
            {t("footer.registeredValue")}
          </p>
          <p>
            <span className="block font-medium uppercase tracking-widest text-foreground/80">
              {t("footer.companyCode")}
            </span>
            152027278
          </p>
          <div>
            <span className="block font-medium uppercase tracking-widest text-foreground/80">
              {t("contact.headquarters")}
            </span>
            <span>
              KN 89 St, No. 19, Kabasengerezi cell, Muhima sector, Nyarugenge District, Kigali City
            </span>
            <a
              href="https://maps.app.goo.gl/ui2Ue5inixXUDiXMA"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1.5 inline-flex items-center gap-1.5 font-medium text-emerald hover:underline"
            >
              <MapPin className="h-3.5 w-3.5" />
              <span>{t("footer.viewLocation")} →</span>
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-border/60 pt-6 md:flex-row md:items-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Mashariki Life. {t("footer.copyright")} ·{" "}
            {t("footer.kigali")}
          </p>
          <div className="flex flex-wrap items-center gap-3 text-muted-foreground">
            <Link href="/privacy-policy" className="text-xs hover:text-foreground transition">
              {t("cookieConsent.privacyPolicy")}
            </Link>
            <Link href="/cookie-policy" className="text-xs hover:text-foreground transition">
              {t("cookieConsent.cookiePolicy")}
            </Link>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("open-cookie-settings"))}
              className="text-xs hover:text-foreground transition underline-offset-2 hover:underline"
            >
              {t("cookieConsent.settings")}
            </button>
            <span className="hidden sm:inline-block h-4 w-px bg-border" aria-hidden="true" />

            {/* Redesigned Social Media Icons */}
            <div className="flex items-center gap-2">
              {SOCIAL.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className={`grid h-9 w-9 place-items-center rounded-xl border border-border/80 bg-background/80 text-muted-foreground shadow-sm transition-all duration-300 hover:scale-110 active:scale-95 ${s.hoverClasses}`}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
