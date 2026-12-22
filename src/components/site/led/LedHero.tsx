"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  ChevronRight,
  Droplet,
  Zap,
  ShoppingBag,
  Sun,
  Grid2x2,
} from "lucide-react";
import stadium from "@/assets/images/hero/stadium-led.webp";
import { SiteImage } from "@/components/site/SiteImage";
import { useText } from "@/components/site/products/text";
import { track } from "@/lib/analytics";
import { getLedSpecs, RENT_TYPES, todayISO, typeLabel, waLink, type LedPrefill } from "@/lib/led";
import { LedDatePicker, LedSelect } from "./fields";
import { GRADIENT } from "./shared";

const GLASS_INK = "border border-white/[.14] bg-[#0b1512]/55 backdrop-blur-[28px]";

export function LedHero({ onQuote }: { onQuote: (p: Partial<LedPrefill>) => void }) {
  const { L } = useText();
  const s = getLedSpecs();
  const [type, setType] = useState("concert");
  const [date, setDate] = useState("");
  const [venue, setVenue] = useState<"indoor" | "outdoor">("indoor");

  const waText = `Hi, I'd like to rent an ${venue} LED screen for a ${typeLabel("rent", type).toLowerCase()}${date ? ` on ${date}` : ""}.`;

  const strip = [
    { icon: Grid2x2, value: s.indoor.pitch, label: L("Indoor pixel pitch", "室内点间距") },
    { icon: Droplet, value: s.outdoor.rating, label: L("Outdoor waterproof", "室外防水") },
    { icon: Sun, value: s.outdoor.brightness, label: L("Sunlight-readable", "强光下清晰") },
    { icon: Zap, value: s.indoor.refresh, label: L("Flicker-free refresh", "无闪烁刷新率") },
  ];

  return (
    <section
      id="top"
      aria-labelledby="led-title"
      className="relative isolate -mt-16 overflow-hidden bg-[#0b1512] text-white lg:min-h-[816px]"
    >
      <SiteImage
        src={stadium.src}
        alt="Floodlit football stadium with a large LED video wall behind the pitch"
        fetchPriority="high"
        sizes="100vw"
        className="led-zoom absolute inset-0 -z-40 h-full w-full object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-30 bg-[#005A2C]/35 mix-blend-color" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 hidden bg-[linear-gradient(90deg,rgba(11,21,18,.94)_0%,rgba(11,21,18,.82)_40%,rgba(11,21,18,.35)_62%,rgba(11,21,18,.25)_100%)] lg:block"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(11,21,18,.75)_0%,rgba(11,21,18,.82)_50%,rgba(11,21,18,.96)_100%)] lg:bg-[linear-gradient(180deg,rgba(11,21,18,.7)_0%,rgba(11,21,18,0)_18%,rgba(11,21,18,0)_70%,rgba(11,21,18,.85)_100%)]"
      />

      <span
        aria-hidden="true"
        className="absolute inset-x-[max(24px,calc(50%-600px))] top-[116px] hidden h-px bg-white/[.12] xl:block"
      />
      <div className="flex flex-col gap-8 px-5 pb-6 pt-32 lg:block lg:px-0 lg:pb-0 lg:pt-0">
        <div className="lg:absolute lg:left-[max(24px,calc(50%-600px))] lg:top-[187px] lg:w-[620px]">
          <div className="flex flex-col gap-5 lg:gap-[22px]">
            <nav
              aria-label="Breadcrumb"
              className="led-rise flex items-center gap-1.5 text-[13px]"
              style={{ "--i": 0 } as React.CSSProperties}
            >
              <Link href="/" className="text-white/55 hover:text-white">
                {L("Home", "首页")}
              </Link>
              <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 text-white/40" />
              <span aria-current="page" className="text-white/90">
                {L("LED Displays", "LED 显示屏")}
              </span>
            </nav>
            <p
              className={`led-rise inline-flex h-8 w-fit items-center gap-2.5 rounded-full px-3.5 text-[13px] font-medium ${GLASS_INK}`}
              style={{ "--i": 1 } as React.CSSProperties}
            >
              <span className="h-2 w-2 rounded-full bg-[#25D366] shadow-[0_0_0_3px_rgba(37,211,102,.25)]" />
              {L("Rental & sales · Indoor & outdoor", "租赁与销售 · 室内与室外")}
            </p>
            <h1
              id="led-title"
              className="led-rise font-hero text-[42px] font-bold leading-none tracking-[-.045em] lg:text-[72px]"
              style={{ "--i": 2 } as React.CSSProperties}
            >
              <span className="block">{L("Big screens.", "大屏幕。")}</span>
              <span className="block text-[#5FCB73]">{L("Bigger moments.", "更大的时刻。")}</span>
            </h1>
            <p
              className="led-rise max-w-[560px] text-[15px] leading-[1.55] text-white/75 lg:text-lg"
              style={{ "--i": 3 } as React.CSSProperties}
            >
              {L(
                "Rent indoor and outdoor LED screens for your event — or buy one for your business. High-definition displays with delivery, setup and on-site technicians in Rwanda.",
                "为您的活动租用室内外 LED 大屏，或为您的业务购买。高清显示屏，含送达、搭建和卢旺达现场技术员。",
              )}
            </p>
            <div
              className="led-rise flex flex-col gap-3 lg:flex-row"
              style={{ "--i": 4 } as React.CSSProperties}
            >
              <a
                href="#quote"
                onClick={(e) => {
                  e.preventDefault();
                  onQuote({ mode: "rent" });
                }}
                className={`flex h-[52px] items-center justify-center gap-2.5 rounded-full px-6 text-[15px] font-semibold shadow-[0_14px_30px_-10px_rgba(0,90,44,.4)] transition hover:brightness-110 ${GRADIENT} border border-white/[.16]`}
              >
                <Calendar aria-hidden="true" className="h-[18px] w-[18px]" />
                {L("Rent a screen", "租用大屏")}
              </a>
              <a
                href="#quote"
                onClick={(e) => {
                  e.preventDefault();
                  onQuote({ mode: "buy" });
                }}
                className={`flex h-[52px] items-center justify-center gap-2.5 rounded-full px-6 text-[15px] font-semibold transition hover:bg-white/10 ${GLASS_INK}`}
              >
                <ShoppingBag aria-hidden="true" className="h-[18px] w-[18px]" />
                {L("Buy a screen", "购买大屏")}
              </a>
            </div>
          </div>
        </div>

        {/* Quick rental quote */}
        <form
          aria-label={L("Quick rental quote", "快速租赁报价")}
          onSubmit={(e) => e.preventDefault()}
          className={`led-slide flex flex-col gap-4 rounded-[28px] p-5 lg:absolute lg:right-[max(24px,calc(50%-600px))] lg:top-[224px] lg:w-[380px] lg:p-6 ${GLASS_INK}`}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-hero text-[19px] font-bold">
                {L("Quick rental quote", "快速租赁报价")}
              </p>
              <p className="mt-1 text-xs text-white/60">
                {L(
                  "Tell us the basics — we'll get back to you.",
                  "告诉我们基本信息——我们会尽快回复。",
                )}
              </p>
            </div>
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#F59E0B]/[.16] text-[#FBBF24]">
              <Calendar aria-hidden="true" className="h-5 w-5" />
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex min-w-0 flex-col gap-1.5">
              <label htmlFor="quick-type" className="text-[11px] font-medium text-white/60">
                {L("Event type", "活动类型")}
              </label>
              <LedSelect
                id="quick-type"
                tone="dark"
                value={type}
                onChange={setType}
                options={RENT_TYPES}
                placeholder={L("Choose", "请选择")}
              />
            </div>
            <div className="flex min-w-0 flex-col gap-1.5">
              <label htmlFor="quick-date" className="text-[11px] font-medium text-white/60">
                {L("Event date", "活动日期")}
              </label>
              <LedDatePicker
                id="quick-date"
                tone="dark"
                value={date}
                onChange={setDate}
                min={todayISO()}
                placeholder={L("Select date", "选择日期")}
              />
            </div>
          </div>
          <fieldset>
            <legend className="mb-1.5 text-[11px] font-medium text-white/60">
              {L("Venue", "场地")}
            </legend>
            <div className="grid grid-cols-2 gap-1 rounded-xl bg-white/[.06] p-1">
              {(["indoor", "outdoor"] as const).map((v) => (
                <label key={v} className="cursor-pointer">
                  <input
                    type="radio"
                    name="quick-venue"
                    value={v}
                    checked={venue === v}
                    onChange={() => setVenue(v)}
                    className="peer sr-only"
                  />
                  <span className="flex h-9 items-center justify-center rounded-lg text-[13px] font-semibold text-white/70 transition peer-checked:bg-white peer-checked:text-[#0b1512] peer-focus-visible:ring-2 peer-focus-visible:ring-[#5FCB73]">
                    {v === "indoor" ? L("Indoor", "室内") : L("Outdoor", "室外")}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <button
            type="button"
            onClick={() => onQuote({ mode: "rent", type, date, venue })}
            className={`flex h-[50px] w-full items-center justify-center gap-2 rounded-[14px] text-[15px] font-semibold transition hover:brightness-110 ${GRADIENT} border border-white/[.12]`}
          >
            {L("Check availability", "查询档期")}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </button>
          <a
            href={waLink(waText)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp"
            onClick={() => track("led_whatsapp_click", "hero quick quote")}
            className="text-center text-xs font-medium text-[#5FCB73] hover:underline"
          >
            {L("or message us on WhatsApp", "或通过 WhatsApp 联系我们")}
          </a>
        </form>

        {/* Spec strip */}
        <ul
          className={`grid grid-cols-2 rounded-3xl lg:absolute lg:inset-x-[max(24px,calc(50%-600px))] lg:bottom-7 lg:grid-cols-4 ${GLASS_INK}`}
        >
          {strip.map(({ icon: Icon, value, label }, i) => (
            <li
              key={label}
              className={`flex flex-col items-start gap-2.5 p-4 lg:flex-row lg:items-center lg:gap-4 lg:px-8 lg:py-6 ${
                i % 2 === 1 ? "border-l border-white/10" : ""
              } ${i >= 2 ? "border-t border-white/10" : ""} lg:border-t-0 ${i > 0 ? "lg:border-l lg:border-white/10" : "lg:border-l-0"}`}
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 text-[#5FCB73]">
                <Icon aria-hidden="true" className="h-[18px] w-[18px]" />
              </span>
              <span>
                <span className="block font-hero text-[17px] font-bold lg:text-xl">{value}</span>
                <span className="block text-xs text-white/55">{label}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
