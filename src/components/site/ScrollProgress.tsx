"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { SCROLL_SPRING } from "@/lib/motion";

/** Thin bar along the top edge of the header that fills as the visitor scrolls down the page. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, SCROLL_SPRING);
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="scroll-progress fixed inset-x-0 top-0 z-[55] h-[3px] origin-left"
    />
  );
}
