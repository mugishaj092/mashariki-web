"use client";

import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { DIRECTIONS_URL } from "@/components/site/contact/links";
import { SiteImage } from "@/components/site/SiteImage";
import { useText } from "@/components/site/products/text";
import { SHOWROOM_ALT, SHOWROOM_PHOTO } from "./content";
import { GRADIENT } from "./shared";

const RING = "pointer-events-none absolute rounded-full border border-white/[.08]";

export function AboutCta() {
  const { zh, L } = useText();

  return (
    <section
      aria-labelledby="visit-title"
      className={`relative mx-auto flex w-[min(1200px,100%-40px)] flex-col-reverse gap-6 overflow-hidden rounded-[28px] p-2.5 pb-7 lg:w-[min(1200px,100%-48px)] lg:flex-row lg:items-center lg:gap-12 lg:rounded-[36px] lg:p-3.5 lg:pb-3.5 lg:pl-14 ${GRADIENT}`}
    >
      <span
        aria-hidden="true"
        className={`${RING} -right-20 -top-48 hidden h-[460px] w-[460px] lg:block`}
      />
      <span
        aria-hidden="true"
        className={`${RING} bottom-[-120px] left-[38%] hidden h-[300px] w-[300px] lg:block`}
      />

      <div className="relative flex flex-1 flex-col gap-4 px-3.5 lg:px-0">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[.12em] text-white/80">
          <MapPin aria-hidden="true" className="h-3.5 w-3.5" />
          {L("Visit us", "欢迎到访")}
        </p>
        <h2
          id="visit-title"
          className="font-hero text-[28px] font-bold leading-[1.15] tracking-[-.02em] lg:text-[40px]"
        >
          {L("Come and see it in person.", "欢迎亲临现场。")}
        </h2>
        <p className="max-w-[460px] text-[15px] leading-[1.6] text-white/75 lg:text-base">
          {L(
            "Three showroom floors of solar, lighting, LED screens and home products at KN 89 St, No. 19, Muhima, Kigali.",
            "三层展厅，展示太阳能、照明、LED 屏幕和家居产品，地址：基加利 Muhima，KN 89 St 19 号。",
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
          <Link
            href="/contact"
            className="flex h-[50px] items-center justify-center gap-2.5 rounded-full border border-white/35 px-6 text-[15px] font-semibold transition hover:bg-white/10"
          >
            {L("Contact us", "联系我们")}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <SiteImage
        src={SHOWROOM_PHOTO}
        alt={zh ? SHOWROOM_ALT.zh : SHOWROOM_ALT.en}
        sizes="(min-width: 1024px) 500px, 100vw"
        className="relative h-[190px] w-full rounded-[22px] object-cover lg:h-[300px] lg:w-[500px] lg:shrink-0 lg:rounded-[26px]"
      />
    </section>
  );
}
