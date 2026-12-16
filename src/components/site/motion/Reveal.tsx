"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";
import { DISTANCE, EASE_OUT, VIEWPORT } from "@/lib/motion";

export type RevealDirection = "up" | "down" | "left" | "right" | "none";

/** Starting offset for each reveal direction. */
function offsetFor(direction: RevealDirection, distance: number) {
  switch (direction) {
    case "up":
      return { y: distance };
    case "down":
      return { y: -distance };
    case "left":
      return { x: -distance };
    case "right":
      return { x: distance };
    default:
      return {};
  }
}

type RevealProps = {
  children: ReactNode;
  /** Travel distance in pixels. Larger values feel more dramatic. */
  distance?: number;
  direction?: RevealDirection;
  /** Starting scale — use slightly below 1 for a "settling in" feel. */
  scale?: number;
  /** Starting blur radius in pixels — adds depth to large media. */
  blur?: number;
  delay?: number;
  duration?: number;
  /** Re-animate every time the element re-enters the viewport. */
  repeat?: boolean;
  /** Fraction of the element that must be visible before animating. */
  amount?: number;
} & Omit<
  HTMLMotionProps<"div">,
  "initial" | "animate" | "whileInView" | "viewport" | "transition" | "variants"
>;

/**
 * Directional, viewport-triggered entrance animation.
 *
 * The workhorse for scroll reveals: fades and travels an element into place
 * the first time it enters the viewport.
 */
export function Reveal({
  children,
  distance = DISTANCE,
  direction = "up",
  scale,
  blur,
  delay = 0,
  duration = 0.7,
  repeat = false,
  amount = VIEWPORT.amount,
  className,
  ...rest
}: RevealProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        ...offsetFor(direction, distance),
        ...(scale !== undefined ? { scale } : {}),
        ...(blur ? { filter: `blur(${blur}px)` } : {}),
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        ...(scale !== undefined ? { scale: 1 } : {}),
        ...(blur ? { filter: "blur(0px)" } : {}),
      }}
      viewport={{ once: !repeat, amount }}
      transition={{ duration, delay, ease: EASE_OUT }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
