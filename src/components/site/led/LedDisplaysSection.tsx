"use client";

import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Check,
  Church,
  Heart,
  Mic,
  Monitor,
  Music,
  ShoppingBag,
  Store,
  Sun,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import ledStage from "@/assets/images/hero/led-stage.webp";
import { SiteImage } from "@/components/site/SiteImage";
import { useText } from "@/components/site/products/text";
import { track } from "@/lib/analytics";
import { getLedSpecs, ledQuoteHref, LED_PATH, waLink, WA_BUY, WA_RENT } from "@/lib/led";
import { BTN, Chip, Eyebrow, GRADIENT, WA_TINT, WhatsAppGlyph } from "./shared";

const POPULAR: { icon: LucideIcon; en: string; zh: string; type: string }[] = [
  { icon: Music, en: "Concerts & festivals", zh: "演唱会与音乐节", type: "concert" },
  { icon: Mic, en: "Conferences", zh: "会议", type: "conference" },
  { icon: Heart, en: "Weddings & ceremonies", zh: "婚礼与庆典", type: "wedding" },
  { icon: Church, en: "Church events", zh: "教堂活动", type: "church" },
  { icon: Trophy, en: "Sports & stadiums", zh: "体育赛事与场馆", type: "sports" },
  { icon: Store, en: "Shops & facades", zh: "店面与外墙", type: "shop" },
];

const GLASS =
  "rounded-[20px] border border-white/[.14] bg-[#0b1512]/50 p-[18px] backdrop-blur-[18px]";

/** "LED Displays: rent or buy" — the intro on the home and About pages. */
export function LedDisplaysSection() {
  const { L } = useText();
  const s = getLedSpecs();

  const cards = [
    {
      key: "rent",
      highlight: true,
      icon: Calendar,
      iconClass: "bg-[#F59E0B]/[.14] text-[#D97706]",
      tag: L("Most popular · Rent", "最受欢迎 · 租赁"),
      tagClass: "bg-[#F59E0B]/[.14] text-[#D97706]",
      title: L("Rent a screen for your event", "为您的活动租用大屏"),
      text: L(
        "Concerts, conferences, weddings, church events, sports and launches — delivered, set up and run by our on-site technicians.",
        "演唱会、会议、婚礼、教堂活动、体育赛事与发布会——由现场技术人员送达、搭建并全程运行。",
      ),
      chips: [
        L("Indoor & outdoor", "室内与室外"),
        L("Delivery & setup", "送达与搭建"),
        L("On-site technician", "现场技术员"),
      ],
      cta: L("Get a rental quote", "获取租赁报价"),
      href: ledQuoteHref("rent"),
      wa: waLink(WA_RENT),
    },
    {
      key: "buy",
      highlight: false,
      icon: ShoppingBag,
      iconClass: "bg-[#2E9A3C]/[.14] text-[var(--c-accent)]",
      tag: L("Buy", "购买"),
      tagClass: "bg-[#2E9A3C]/[.14] text-[var(--c-accent)]",
      title: L("Buy a permanent screen", "购买固定安装大屏"),
      text: L(
        "For shop fronts, building facades, stadiums, churches and halls — supplied and installed, outright purchase with warranty.",
        "适用于店面、建筑外墙、体育场馆、教堂和礼堂——供货并安装，一次性购买并享质保。",
      ),
      chips: [
        L("Outright purchase", "一次性购买"),
        L("Warranty", "质保"),
        L("Installation", "安装"),
      ],
      cta: L("Get a purchase quote", "获取购买报价"),
      href: ledQuoteHref("buy"),
      wa: waLink(WA_BUY),
    },
  ];

  return (
    <section
      id="led-displays"
      aria-labelledby="led-displays-title"
      className="led-ui scroll-mt-20 px-5 py-14 lg:px-0 lg:py-[120px]"
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-8 lg:gap-12">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div className="flex flex-col gap-4 lg:max-w-[700px]">
            <Eyebrow>{L("LED Displays · Rental & Sales", "LED 显示屏 · 租赁与销售")}</Eyebrow>
            <h2
              id="led-displays-title"
              className="font-hero text-[30px] font-bold leading-[1.1] tracking-[-.03em] lg:text-[46px]"
            >
              {L("Indoor & outdoor LED screens.", "室内与室外 LED 大屏。")}
              <span className="text-[var(--c-muted)]">
                {L(" Rent one for your event — or buy one to keep.", " 活动租用，或买下长期使用。")}
              </span>
            </h2>
          </div>
          <div className="flex flex-col gap-3 lg:w-[400px]">
            <p className="text-[15px] leading-[1.65] text-[var(--c-muted)] lg:text-base">
              {L(
                "From concerts and conferences to shop fronts and stadiums — we supply, install and run high-definition LED screens, with on-site technicians and setup in Rwanda.",
                "从演唱会、会议到店面和体育场——我们在卢旺达供应、安装并运营高清 LED 大屏，并提供现场技术员和搭建服务。",
              )}
            </p>
            <Link
              href={LED_PATH}
              className="inline-flex items-center gap-2 text-[15px] font-semibold text-[var(--c-accent)] hover:underline"
            >
              {L("Explore LED displays", "了解 LED 显示屏")}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[640px_1fr]">
          {/* Showcase photo */}
          <div className="relative isolate flex h-[440px] flex-col justify-between overflow-hidden rounded-[32px] bg-[#0b1512] p-5 shadow-[0_30px_60px_-20px_rgba(0,0,0,.18)] lg:h-[700px] lg:p-6">
            <SiteImage
              src={ledStage.src}
              alt={L(
                "Indoor stage with a large green LED screen and beams of stage light over the crowd",
                "舞台上的大型绿色 LED 屏幕与观众席上方的灯光",
              )}
              sizes="(min-width: 1024px) 640px, 100vw"
              className="absolute inset-0 -z-20 h-full w-full object-cover"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(0,0,0,.35)_0%,rgba(0,0,0,0)_30%,rgba(0,0,0,.05)_55%,rgba(11,21,18,.9)_100%)]"
            />
            <div className="flex items-start justify-between gap-3 text-white">
              <p className="inline-flex h-9 items-center gap-2.5 rounded-full border border-white/[.16] bg-[#0b1512]/50 px-3.5 text-[13px] font-medium backdrop-blur-[14px]">
                <span className="led-dot relative h-2 w-2 rounded-full bg-[#25D366] shadow-[0_0_8px_#25D366]" />
                {L("Available to rent & to buy", "可租可买")}
              </p>
              <p className="hidden h-10 items-center gap-2 rounded-full bg-white py-1 pl-1.5 pr-4 text-[13px] font-semibold text-[#0b1512] lg:inline-flex">
                <span className={`grid h-7 w-7 place-items-center rounded-full ${GRADIENT}`}>
                  <Check aria-hidden="true" className="h-3.5 w-3.5" />
                </span>
                {L("Setup & on-site technicians", "搭建与现场技术员")}
              </p>
            </div>

            <div className="grid gap-3 text-white lg:grid-cols-2">
              {[
                {
                  icon: Monitor,
                  label: L("Indoor", "室内"),
                  title: L(`Ultra-HD ${s.indoor.pitch}`, `超高清 ${s.indoor.pitch}`),
                  line: `${s.indoor.refresh} ${L("refresh", "刷新率")} · ${s.indoor.brightness}`,
                },
                {
                  icon: Sun,
                  label: L("Outdoor", "室外"),
                  title: L(`Waterproof ${s.outdoor.pitch}`, `防水 ${s.outdoor.pitch}`),
                  line: `${s.outdoor.rating} · ${s.outdoor.brightness}`,
                },
              ].map(({ icon: Icon, label, title, line }) => (
                <div key={label} className={GLASS}>
                  <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[.12em] text-white/70">
                    <span className="grid h-8 w-8 place-items-center rounded-[10px] bg-white/10 text-white">
                      <Icon aria-hidden="true" className="h-4 w-4" />
                    </span>
                    {label}
                  </p>
                  <p className="mt-3 font-hero text-lg font-bold lg:text-xl">{title}</p>
                  <p className="mt-1 text-[13px] text-white/[.72]">{line}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Rent + Buy */}
          <div className="flex flex-col gap-6">
            {cards.map((c) => (
              <article
                key={c.key}
                className={`flex flex-1 flex-col gap-3.5 rounded-[28px] bg-[var(--c-surface)] p-[22px] lg:p-7 ${
                  c.highlight
                    ? "border-[1.5px] border-[var(--c-accent)]/50 shadow-[0_20px_40px_-18px_rgba(0,0,0,.08)]"
                    : "border border-[var(--c-border)]"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`grid h-[52px] w-[52px] place-items-center rounded-2xl ${c.iconClass}`}
                  >
                    <c.icon aria-hidden="true" className="h-6 w-6" />
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[.08em] ${c.tagClass}`}
                  >
                    {c.tag}
                  </span>
                </div>
                <h3 className="font-hero text-[21px] font-bold leading-tight lg:text-2xl">
                  {c.title}
                </h3>
                <p className="text-[15px] leading-[1.6] text-[var(--c-muted)]">{c.text}</p>
                <ul className="flex flex-wrap gap-2">
                  {c.chips.map((chip) => (
                    <Chip key={chip}>
                      <Check aria-hidden="true" className="h-3.5 w-3.5" />
                      {chip}
                    </Chip>
                  ))}
                </ul>
                <div className="mt-auto flex gap-2.5 pt-2">
                  <Link
                    href={c.href}
                    className={`${BTN} h-[50px] flex-1 ${
                      c.highlight
                        ? `${GRADIENT} hover:brightness-110`
                        : "bg-[var(--c-surface-2)] hover:bg-[var(--c-border)]"
                    }`}
                  >
                    {c.cta}
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                  <a
                    href={c.wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chat with us on WhatsApp"
                    onClick={() => track("led_whatsapp_click", `section ${c.key}`)}
                    className={`grid h-[50px] w-[50px] shrink-0 place-items-center rounded-[14px] transition hover:brightness-95 ${WA_TINT}`}
                  >
                    <WhatsAppGlyph />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-4">
          <p className="text-sm font-semibold text-[var(--c-subtle)]">
            {L("Popular for", "热门场景")}
          </p>
          <ul className="flex flex-wrap gap-2.5">
            {POPULAR.map(({ icon: Icon, en, zh, type }) => (
              <li key={type}>
                <Link
                  href={`${LED_PATH}#events`}
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-[var(--c-border)] bg-[var(--c-surface)] px-4 text-sm font-medium transition hover:border-[var(--c-accent)]/40"
                >
                  <Icon aria-hidden="true" className="h-4 w-4 text-[var(--c-accent)]" />
                  {L(en, zh)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
