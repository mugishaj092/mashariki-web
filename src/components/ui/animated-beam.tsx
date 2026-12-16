"use client";

// Adapted from Magic UI's AnimatedBeam. The connector here turns at right angles
// with rounded corners, so the light travels along the path as a short dash
// (Magic UI sweeps a horizontal gradient, which cannot follow a corner).

import { useEffect, useState, type RefObject } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

type Point = { x: number; y: number };

const CORNER = 10;

/** Horizontal, then vertical, then horizontal; a straight line when the ends line up. */
function route(from: Point, to: Point) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  if (Math.abs(dx) < 1 || Math.abs(dy) < 1) return `M ${from.x} ${from.y} L ${to.x} ${to.y}`;
  const turn = to.x - Math.min(CORNER, Math.abs(dx));
  const r = Math.min(CORNER, Math.abs(dy) / 2, Math.abs(turn - from.x));
  const v = Math.sign(dy);
  return [
    `M ${from.x} ${from.y}`,
    `H ${turn - r}`,
    `Q ${turn} ${from.y} ${turn} ${from.y + v * r}`,
    `V ${to.y - v * r}`,
    `Q ${turn} ${to.y} ${turn + r} ${to.y}`,
    `H ${to.x}`,
  ].join(" ");
}

export function AnimatedBeam({
  containerRef,
  fromRef,
  toRef,
  color,
  lineClassName,
  lineWidth = 1,
  startDot,
  drawDelay = 0,
  beamStart = 0,
  beamEnd = 1,
  cycle = 3.2,
}: {
  containerRef: RefObject<HTMLElement | null>;
  /** The line leaves from the middle of this element's right edge. */
  fromRef: RefObject<HTMLElement | null>;
  /** The line arrives at the middle of this element's left edge. */
  toRef: RefObject<HTMLElement | null>;
  /** Colour of the travelling light. */
  color: string;
  lineClassName: string;
  lineWidth?: number;
  /** Colour of a 7px dot where the line starts. */
  startDot?: string;
  /** Seconds before the resting line draws itself in. */
  drawDelay?: number;
  /** Part of each cycle (0 to 1) during which the light crosses this line. */
  beamStart?: number;
  beamEnd?: number;
  cycle?: number;
}) {
  const reduced = useReducedMotion();
  const inView = useInView(containerRef, { amount: 0.3 });
  const [seen, setSeen] = useState(false);
  const [shape, setShape] = useState({ d: "", x: 0, y: 0, width: 0, height: 0 });

  useEffect(() => {
    if (inView) setSeen(true);
  }, [inView]);

  useEffect(() => {
    const container = containerRef.current;
    const from = fromRef.current;
    const to = toRef.current;
    if (!container || !from || !to) return;

    const measure = () => {
      const box = container.getBoundingClientRect();
      const a = from.getBoundingClientRect();
      const b = to.getBoundingClientRect();
      const start = { x: a.right - box.left, y: a.top + a.height / 2 - box.top };
      setShape({
        ...start,
        d: route(start, { x: b.left - box.left, y: b.top + b.height / 2 - box.top }),
        width: box.width,
        height: box.height,
      });
    };

    measure();
    const observer = new ResizeObserver(measure);
    for (const element of [container, from, to]) observer.observe(element);
    return () => observer.disconnect();
  }, [containerRef, fromRef, toRef]);

  if (!shape.d) return null;

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute left-0 top-0 overflow-visible"
      width={shape.width}
      height={shape.height}
      fill="none"
    >
      <motion.path
        d={shape.d}
        className={lineClassName}
        strokeWidth={lineWidth}
        initial={false}
        animate={{ pathLength: reduced || seen ? 1 : 0, opacity: reduced || seen ? 1 : 0 }}
        transition={{ duration: reduced ? 0 : 0.8, delay: reduced ? 0 : drawDelay }}
      />
      {!reduced && inView && (
        <motion.path
          d={shape.d}
          stroke={color}
          strokeWidth={2}
          strokeLinecap="round"
          pathLength={100}
          // A 16-unit light; the gap is longer than the path so only one shows.
          strokeDasharray="16 200"
          initial={{ strokeDashoffset: 16 }}
          animate={{ strokeDashoffset: [16, 16, -100, -100] }}
          transition={{
            duration: cycle,
            times: [0, beamStart, beamEnd, 1],
            ease: "linear",
            repeat: Infinity,
            delay: 1.6,
          }}
        />
      )}
      {startDot && <circle cx={shape.x} cy={shape.y} r={3.5} fill={startDot} />}
    </svg>
  );
}
