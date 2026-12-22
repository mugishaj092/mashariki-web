"use client";

import { MapPin } from "lucide-react";
import { ArrowRight } from "lucide-react";
import crew from "@/assets/images/hero/led-setup-crew.webp";
import { DIRECTIONS_URL } from "@/components/site/contact/links";
import { SiteImage } from "@/components/site/SiteImage";
import { useText } from "@/components/site/products/text";
import type { LedPrefill } from "@/lib/led";
import { GRADIENT } from "./shared";

export function LedCta({ onQuote }: { onQuote: (p: Partial<LedPrefill>) => void }) {
  const { L } = useText();
  return (
    <section
      aria-labelledby="led-cta-title"
      className={`mx-auto flex w-[min(1200px,100%-40px)] flex-col-reverse gap-6 overflow-hidden rounded-[28px] p-2.5 pb-7 lg:w-[min(1200px,100%-48px)] lg:flex-row lg:items-center lg:gap-12 lg:rounded-[36px] lg:p-3.5 lg:pb-3.5 lg:pl-14 ${GRADIENT}`}
    >
      <div className="flex flex-1 flex-col gap-4 px-3.5 lg:px-0">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[.12em] text-white/80">
          <MapPin aria-hidden="true" className="h-3.5 w-3.5" />
          {L("See them live", "现场体验")}
        </p>
        <h2
          id="led-cta-title"
          className="font-hero text-[26px] font-bold leading-[1.15] tracking-[-.02em] lg:text-[36px]"
        >
          {L("See our screens in action at the Muhima showroom.", "来 Muhima 展厅体验我们的大屏。")}
        </h2>
        <p className="max-w-[480px] text-[15px] leading-[1.6] text-white/75 lg:text-base">
          {L(
            "Visit KN 89 St, No. 19, Muhima, Kigali to compare indoor and outdoor panels side by side.",
            "欢迎到访基加利 Muhima KN 89 St 19 号，并排比较室内和室外面板。",
          )}
        </p>
        <div className="mt-2 flex flex-col gap-3 lg:flex-row">
          <a
            href={DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-[50px] items-center justify-center gap-2.5 rounded-full bg-white px-6 text-[15px] font-semibold text-[#005a2c] transition hover:bg-white/90"
          >
            <MapPin aria-hidden="true" className="h-4 w-4" />
            {L("Get directions", "获取路线")}
          </a>
          <a
            href="#quote"
            onClick={(e) => {
              e.preventDefault();
              onQuote({ mode: "rent" });
            }}
            className="flex h-[50px] items-center justify-center gap-2.5 rounded-full border border-white/35 px-6 text-[15px] font-semibold transition hover:bg-white/10"
          >
            {L("Rent a screen", "租用大屏")}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </div>
      <SiteImage
        src={crew.src}
        alt="Crew rigging an indoor LED screen on a stage"
        sizes="(min-width: 1024px) 480px, 100vw"
        className="h-[190px] w-full rounded-[22px] object-cover lg:h-[300px] lg:w-[480px] lg:shrink-0 lg:rounded-[26px]"
      />
    </section>
  );
}
