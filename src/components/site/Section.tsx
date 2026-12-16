"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { EASE_OUT, staggerContainer, staggerItem } from "@/lib/motion";

export function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
      className={`mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 bg-background/50 ${className}`}
    >
      {children}
    </motion.section>
  );
}

/** Section title block: the eyebrow line draws in, then title and subtitle rise one after another. */
export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}) {
  return (
    <motion.div
      variants={staggerContainer(0.1)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      {eyebrow && (
        <motion.p
          variants={staggerItem(16)}
          className={`mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-emerald ${
            align === "center" ? "justify-center" : ""
          }`}
        >
          <motion.span
            aria-hidden="true"
            variants={{
              hidden: { scaleX: 0 },
              show: { scaleX: 1, transition: { duration: 0.7, ease: EASE_OUT } },
            }}
            className="h-px w-8 origin-left bg-emerald"
          />
          {eyebrow}
        </motion.p>
      )}
      <motion.h2
        variants={staggerItem(24, 0.7)}
        className="font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          variants={staggerItem(20, 0.7)}
          className="mt-4 text-base text-muted-foreground sm:text-lg"
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
