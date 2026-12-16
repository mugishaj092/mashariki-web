"use client";

import { useEffect, useRef } from "react";
import { SantaHatLogo, type SantaHatLogoApi } from "@/components/ui/santa-hat-logo";

// The centre of the curve formed by the fur brim. Placing it at the middle of the
// round logo makes the brim follow the logo, so the hat looks worn.
const HAT_ANCHOR = [0.11, 1];
// The pom-pom area, cut out so it can swing on its own.
const HAT_TAIL = [
  [0.765, 0.615],
  [0.96, 0.54],
  [1.03, 0.54],
  [1.03, 1.03],
  [0.69, 1.03],
  [0.69, 0.77],
  [0.765, 0.72],
];
const STEP_MS = 4000;

/** The Mashariki Life logo wearing a Santa hat, on the home hero. */
export function HeroSantaHat({ paused }: { paused: boolean }) {
  const api = useRef<SantaHatLogoApi | null>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  // Tip the hat, toss it, then drop it in again, over and over.
  useEffect(() => {
    let step = 0;
    const timer = window.setInterval(() => {
      if (pausedRef.current || document.hidden) return;
      const actions = [api.current?.tip, api.current?.toss, api.current?.replay];
      actions[step++ % actions.length]?.();
    }, STEP_MS);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="absolute right-3 top-[116px] z-10 size-24 sm:size-32 lg:right-[max(24px,calc(50%-600px))] lg:top-[104px] lg:size-[min(27svh,230px)]">
      <SantaHatLogo
        src="/christmas/logo-badge.svg?v=7"
        hat="/christmas/santa-hat.webp"
        alt="Mashariki Life logo wearing a Santa hat"
        logoSize={0.56}
        logoBase={0.95}
        hatWidth={0.88}
        hatX={0.49}
        hatY={0.68}
        hatRotate={-6}
        hatAnchor={HAT_ANCHOR}
        hatTail={HAT_TAIL}
        snow={0}
        ground={false}
        speed={paused ? 0 : 1}
        apiRef={api}
      />
    </div>
  );
}
