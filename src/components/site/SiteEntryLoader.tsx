"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useI18n } from "@/lib/i18n/i18n";
import { SiteImage } from "@/components/site/SiteImage";

export function SiteEntryLoader() {
  const { language } = useI18n();
  const [show, setShow] = useState(true);
  const [percent, setPercent] = useState(12);

  useEffect(() => {
    // Check if user has already seen entry animation during this browser session
    const hasEntered = typeof window !== "undefined" ? sessionStorage.getItem("ml_entered") : null;
    if (hasEntered) {
      setShow(false);
      return;
    }

    // Step-wise progress simulation for a smooth entrance
    const t1 = setTimeout(() => setPercent(42), 100);
    const t2 = setTimeout(() => setPercent(78), 250);
    const t3 = setTimeout(() => setPercent(100), 450);
    const t4 = setTimeout(() => {
      setShow(false);
      try {
        sessionStorage.setItem("ml_entered", "1");
      } catch {
        // storage disabled or private mode
      }
    }, 650);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="site-entry-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04, filter: "blur(8px)" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="entry-loader fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#0d100f] text-foreground select-none overflow-hidden"
        >
          {/* Ambient radial glow background */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald/15 blur-[120px]" />
            <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500/10 blur-[90px]" />
          </div>

          <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-sm">
            {/* Animated Logo Sphere Container */}
            <div className="relative mb-6">
              {/* Outer pulsing energy rings */}
              <motion.div
                animate={{
                  scale: [1, 1.15, 1],
                  opacity: [0.35, 0.7, 0.35],
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -inset-3 rounded-full bg-gradient-to-tr from-emerald-500/30 to-amber-400/20 blur-md"
              />

              <motion.div
                initial={{ scale: 0.85, opacity: 0, y: 15 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="relative h-24 w-24 sm:h-28 sm:w-28 rounded-full overflow-hidden shadow-[0_15px_35px_rgba(0,0,0,0.35)] border border-emerald/30 p-0.5 bg-background/50 backdrop-blur-md"
              >
                <SiteImage
                  sizes="96px"
                  priority
                  src="/brand-logo.png"
                  alt="Mashariki Life"
                  className="h-full w-full object-contain"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = "/logo.png";
                  }}
                />
              </motion.div>
            </div>

            {/* Brand Title */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground"
            >
              Mashariki<span className="text-gradient-gold"> Life</span>
            </motion.p>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.5 }}
              className="mt-1 text-xs sm:text-sm text-muted-foreground font-medium tracking-wide"
            >
              {language === "zh"
                ? "东方新生活 · 绿色能源与智慧照明"
                : "New Life From The East · Green Energy & Smart Living"}
            </motion.p>

            {/* Loading Progress Bar */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.4 }}
              className="mt-8 w-48 sm:w-56"
            >
              <div className="h-1.5 w-full rounded-full bg-secondary/80 overflow-hidden border border-border/50">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-amber-400"
                  initial={{ width: "0%" }}
                  animate={{ width: `${percent}%` }}
                  transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.4 }}
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
