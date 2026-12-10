import type { Transition, Variants } from "framer-motion";

/**
 * Shared motion tokens.
 *
 * Every scroll-driven animation in the site pulls its easing, distance and
 * viewport thresholds from here so the whole experience reads as one
 * continuous language rather than a collection of unrelated effects.
 */

/** Signature ease used across the site — fast start, long soft settle. */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/** Softer, slightly later ease for large surfaces (images, panels). */
export const EASE_SOFT = [0.16, 1, 0.3, 1] as const;

/** Spring used for elements that should feel attached to the scroll. */
export const SCROLL_SPRING = { stiffness: 120, damping: 30, restDelta: 0.001 } as const;

export const DURATION = {
  fast: 0.45,
  base: 0.7,
  slow: 1.05,
  hero: 1.4,
} as const;

/** Default travel distance for a directional reveal, in pixels. */
export const DISTANCE = 32;

/** Viewport thresholds tuned for "just entering the screen" behaviour. */
export const VIEWPORT = { once: true, amount: 0.2 } as const;
/** Fires as soon as a sliver of the element appears — for tall sections. */
export const VIEWPORT_EARLY = { once: true, amount: 0.08 } as const;
/** Fires only once the element is comfortably in view. */
export const VIEWPORT_LATE = { once: true, amount: 0.4 } as const;

export function easeTransition(duration: number = DURATION.base, delay = 0): Transition {
  return { duration, delay, ease: EASE_OUT };
}

/** Parent variants that propagate a staggered reveal to its children. */
export function staggerContainer(stagger = 0.08, delayChildren = 0.05): Variants {
  return {
    hidden: {},
    show: {
      transition: { staggerChildren: stagger, delayChildren },
    },
  };
}

/** Child variant: fade + rise, the default staggered item. */
export function staggerItem(distance: number = DISTANCE, duration: number = 0.6): Variants {
  return {
    hidden: { opacity: 0, y: distance },
    show: { opacity: 1, y: 0, transition: easeTransition(duration) },
  };
}
