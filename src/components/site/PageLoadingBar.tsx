"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function PageLoadingBar({ pathname }: { pathname: string }) {
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Start page transition progress animation when pathname changes
    setLoading(true);
    setProgress(25);

    const step1 = setTimeout(() => {
      setProgress(75);
    }, 120);

    const step2 = setTimeout(() => {
      setProgress(100);
    }, 320);

    const step3 = setTimeout(() => {
      setLoading(false);
      setProgress(0);
    }, 550);

    return () => {
      clearTimeout(step1);
      clearTimeout(step2);
      clearTimeout(step3);
    };
  }, [pathname]);

  return (
    <AnimatePresence>
      {loading && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-[3px] overflow-hidden"
        >
          {/* Glowing background track */}
          <div className="absolute inset-0 bg-emerald/20" />

          {/* Animated active bar */}
          <motion.div
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.35 }}
            className="relative h-full bg-gradient-to-r from-emerald-500 via-emerald-400 to-amber-300 shadow-[0_0_14px_rgba(16,185,129,0.85)]"
          >
            {/* Shimmer light beam at the leading head */}
            <div className="absolute right-0 top-1/2 h-2.5 w-6 -translate-y-1/2 rounded-full bg-white/90 blur-[2px] shadow-[0_0_8px_#ffffff]" />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
