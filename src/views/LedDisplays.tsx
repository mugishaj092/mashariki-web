"use client";

import { useCallback, useEffect, useState } from "react";
import { LedCta } from "@/components/site/led/LedCta";
import { LedEvents } from "@/components/site/led/LedEvents";
import { LedHero } from "@/components/site/led/LedHero";
import { LedHowItWorks } from "@/components/site/led/LedHowItWorks";
import { LedQuote } from "@/components/site/led/LedQuote";
import { LedRentBuy } from "@/components/site/led/LedRentBuy";
import { LedScreens } from "@/components/site/led/LedScreens";
import { LedStickyBar } from "@/components/site/led/LedStickyBar";
import { EMPTY_PREFILL, readPrefill, type LedPrefill } from "@/lib/led";

export function LedDisplays() {
  const [prefill, setPrefill] = useState<LedPrefill>(EMPTY_PREFILL);

  // Sections ask the quote form to carry values over, then scroll to it.
  const toQuote = useCallback((p: Partial<LedPrefill>) => {
    setPrefill((cur) => ({
      ...EMPTY_PREFILL,
      type: p.type ?? "",
      date: p.date ?? "",
      venue: p.venue ?? "",
      product: p.product ?? "",
      mode: p.mode ?? cur.mode,
      nonce: cur.nonce + 1,
    }));
    const el = document.getElementById("quote");
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el?.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
    history.replaceState(null, "", `#quote`);
  }, []);

  // ?mode=rent|buy&type=&date=&venue=&product= from the address bar.
  useEffect(() => {
    const p = readPrefill(window.location.search);
    if (Object.keys(p).length) setPrefill({ ...EMPTY_PREFILL, ...p, nonce: 1 });
  }, []);

  return (
    <div className="led-ui flex flex-col gap-14 pb-24 lg:gap-[120px] lg:pb-[120px]">
      <LedHero onQuote={toQuote} />
      <LedScreens onQuote={toQuote} />
      <LedRentBuy onQuote={toQuote} />
      <LedEvents onQuote={toQuote} />
      <LedHowItWorks />
      <LedQuote prefill={prefill} />
      <LedCta onQuote={toQuote} />
      <LedStickyBar onQuote={toQuote} />
    </div>
  );
}
