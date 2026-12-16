"use client";

import { motion } from "framer-motion";
import type { ElementType } from "react";
import { EASE_OUT } from "@/lib/motion";

/**
 * Text that rises into place piece by piece: word by word for Latin text,
 * character by character for Chinese (which has no spaces).
 * `onView` animates when scrolled into view; otherwise it animates on load.
 */
export function TextReveal({
  text,
  as = "p",
  className,
  delay = 0,
  stagger,
  onView = true,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
  onView?: boolean;
}) {
  const cjk = /[㐀-鿿]/.test(text);
  const parts = cjk ? Array.from(text) : text.split(/(\s+)/);
  const step = stagger ?? (cjk ? 0.035 : 0.06);
  const Tag = motion[as as "p"] ?? motion.p;
  const trigger = onView
    ? { whileInView: "show", viewport: { once: true, amount: 0.6 } }
    : { animate: "show" };

  return (
    <Tag
      className={className}
      aria-label={text}
      initial="hidden"
      {...trigger}
      variants={{ hidden: {}, show: { transition: { staggerChildren: step, delayChildren: delay } } }}
    >
      {parts.map((part, i) =>
        /^\s+$/.test(part) ? (
          <span key={i}> </span>
        ) : (
          <span key={i} aria-hidden="true" className="inline-block overflow-hidden align-bottom">
            <motion.span
              className="inline-block"
              variants={{
                hidden: { y: "110%", opacity: 0 },
                show: { y: "0%", opacity: 1, transition: { duration: 0.7, ease: EASE_OUT } },
              }}
            >
              {part}
            </motion.span>
          </span>
        ),
      )}
    </Tag>
  );
}
