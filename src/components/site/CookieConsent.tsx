"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Cookie, ShieldCheck, X } from "lucide-react";
import { useI18n } from "@/lib/i18n/i18n";

const STORAGE_KEY = "mashariki_cookie_consent";

export function CookieConsent() {
  const { t } = useI18n();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user has already made a decision (accept or deny)
    const consent = typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null;
    if (!consent) {
      // Brief delay to let initial page render smoothly before popping up
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 700);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    // Listen for custom trigger to reopen cookie settings (e.g. from footer)
    const handleOpenSettings = () => {
      setIsVisible(true);
    };
    window.addEventListener("open-cookie-settings", handleOpenSettings);
    return () => window.removeEventListener("open-cookie-settings", handleOpenSettings);
  }, []);

  const handleChoice = (decision: "accepted" | "denied") => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          status: decision,
          timestamp: new Date().toISOString(),
        }),
      );
    } catch {
      // fallback
    }
    // Notification disappears immediately
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <aside
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-title"
          aria-describedby="cookie-desc"
          className="fixed inset-x-0 bottom-0 z-[90] p-4 sm:p-6 pointer-events-none flex justify-center sm:justify-end"
        >
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto w-full max-w-lg rounded-2xl border border-border/80 bg-background/95 p-5 shadow-[0_20px_50px_rgba(0,0,0,0.3)] backdrop-blur-xl sm:p-6"
          >
            <div className="flex items-start gap-4">
              <div className="hidden sm:flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald/10 text-emerald shadow-sm border border-emerald/20">
                <Cookie className="h-6 w-6" />
              </div>

              <div className="flex-1 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="sm:hidden text-emerald">
                      <Cookie className="h-5 w-5" />
                    </span>
                    <h3
                      id="cookie-title"
                      className="font-display text-base font-semibold tracking-tight text-foreground flex items-center gap-1.5"
                    >
                      <ShieldCheck className="h-4 w-4 text-emerald" />
                      {t("cookieConsent.title")}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleChoice("denied")}
                    aria-label="Close and deny cookies"
                    className="rounded-lg p-1 text-muted-foreground hover:bg-secondary hover:text-foreground transition"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <p
                  id="cookie-desc"
                  className="text-xs sm:text-sm leading-relaxed text-muted-foreground"
                >
                  {t("cookieConsent.description")}
                </p>

                {/* Policy Links */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs text-muted-foreground">
                  <Link href="/cookie-policy" className="font-medium text-emerald hover:underline">
                    {t("cookieConsent.cookiePolicy")} →
                  </Link>
                  <Link href="/privacy-policy" className="font-medium text-emerald hover:underline">
                    {t("cookieConsent.privacyPolicy")} →
                  </Link>
                </div>

                {/* Actions: Accept or Deny */}
                <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-2.5 pt-3">
                  <button
                    type="button"
                    onClick={() => handleChoice("denied")}
                    className="rounded-xl border border-border/80 bg-secondary/60 px-4 py-2.5 text-xs font-semibold text-foreground transition-all duration-200 hover:bg-secondary hover:border-foreground/20 active:scale-[0.98]"
                  >
                    {t("cookieConsent.deny")}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleChoice("accepted")}
                    className="rounded-xl gradient-emerald px-5 py-2.5 text-xs font-semibold text-primary-foreground shadow-elegant transition-all duration-200 hover:opacity-95 hover:shadow-lg active:scale-[0.98]"
                  >
                    {t("cookieConsent.accept")}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </aside>
      )}
    </AnimatePresence>
  );
}
