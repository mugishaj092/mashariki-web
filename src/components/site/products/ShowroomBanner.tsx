"use client";

import { MapPin, MessageCircle } from "lucide-react";
import { DIRECTIONS_URL } from "@/components/site/contact/links";
import { track } from "@/lib/analytics";
import { WHATSAPP_NUMBER } from "@/lib/products-data";
import { GRADIENT, useText } from "./text";
import { SiteImage } from "@/components/site/SiteImage";

/** Replaces the "visit our showroom" box the old cards repeated. */
export function ShowroomBanner() {
  const { L } = useText();
  const external = { target: "_blank", rel: "noopener noreferrer" };
  return (
    <section
      aria-labelledby="showroom-banner-title"
      className={`flex flex-col gap-6 rounded-[28px] p-3 lg:flex-row lg:items-center lg:gap-10 lg:py-3 lg:pl-12 lg:pr-3 ${GRADIENT}`}
    >
      <SiteImage
        sizes="(min-width: 1024px) 420px, 100vw"
        src="/images/hq-building.jpg"
        alt=""
        loading="lazy"
        className="h-[180px] w-full rounded-[18px] object-cover lg:order-2 lg:h-[232px] lg:w-[420px] lg:shrink-0 lg:rounded-[20px]"
      />
      <div className="min-w-0 flex-1 px-3 pb-3 lg:px-0 lg:py-6">
        <p className="flex items-center gap-2 text-xs font-semibold tracking-[.04em] text-white/80">
          <MapPin aria-hidden="true" className="h-3.5 w-3.5" />
          {L("Visit the showroom", "参观展厅")}
        </p>
        <h2 className="mt-3 font-hero text-2xl font-bold leading-tight lg:text-[30px]">
          {L("See it live at our Muhima showroom.", "亲临 Muhima 展厅，现场体验。")}
        </h2>
        <p className="mt-3 max-w-[520px] text-[15px] leading-[1.55] text-white/70 lg:text-white/[.72]">
          {L(
            "Three floors of LED screens, solar, lighting and sanitary ware — KN 89 St, No. 19, Muhima, Kigali.",
            "三层展厅，展示 LED 大屏、太阳能、灯光与卫浴 — 基加利 Muhima，KN 89 St 19 号。",
          )}
        </p>
        <div className="mt-5 flex flex-col gap-3 lg:flex-row">
          <a
            href={DIRECTIONS_URL}
            {...external}
            className="flex h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-[#0b1512] transition hover:brightness-95"
          >
            <MapPin aria-hidden="true" className="h-4 w-4" />
            {L("Get directions", "查看路线")}
          </a>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            {...external}
            onClick={() => track("whatsapp_click", "products showroom banner")}
            className="hidden h-12 items-center justify-center gap-2 rounded-full border border-white/35 px-6 text-sm font-semibold transition hover:bg-white/10 lg:flex"
          >
            <MessageCircle aria-hidden="true" className="h-4 w-4" />
            {L("Ask an expert on WhatsApp", "通过 WhatsApp 咨询专家")}
          </a>
        </div>
      </div>
    </section>
  );
}
