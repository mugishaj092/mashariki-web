"use client";

import { useEffect, useState } from "react";
import { track } from "@/lib/analytics";
import { waLink, WA_RENT, type LedPrefill } from "@/lib/led";
import { useText } from "@/components/site/products/text";
import { GRADIENT, WA_TINT, WhatsAppGlyph } from "./shared";

/** Phones only: appears after the hero scrolls away, hides while the quote form is on screen. */
export function LedStickyBar({ onQuote }: { onQuote: (p: Partial<LedPrefill>) => void }) {
  const { L } = useText();
  const [pastHero, setPastHero] = useState(false);
  const [onForm, setOnForm] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    const quote = document.getElementById("quote");
    if (!hero || !quote) return;
    const a = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting));
    const b = new IntersectionObserver(([e]) => setOnForm(e.isIntersecting));
    a.observe(hero);
    b.observe(quote);
    return () => {
      a.disconnect();
      b.disconnect();
    };
  }, []);

  const show = pastHero && !onForm;
  return (
    <div
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-40 flex h-16 items-center gap-3 border-t border-[var(--c-border)] bg-[var(--c-surface)] px-4 transition-transform duration-300 lg:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <a
        href="#quote"
        tabIndex={show ? 0 : -1}
        onClick={(e) => {
          e.preventDefault();
          onQuote({ mode: "rent" });
        }}
        className={`flex h-11 flex-1 items-center justify-center rounded-full text-[15px] font-semibold ${GRADIENT}`}
      >
        {L("Get a quote", "获取报价")}
      </a>
      <a
        href={waLink(WA_RENT)}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={show ? 0 : -1}
        aria-label="Chat with us on WhatsApp"
        onClick={() => track("led_whatsapp_click", "sticky bar")}
        className={`grid h-11 w-11 place-items-center rounded-full ${WA_TINT}`}
      >
        <WhatsAppGlyph />
      </a>
    </div>
  );
}
