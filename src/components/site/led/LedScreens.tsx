"use client";

import Link from "next/link";
import { Calendar, Check, Eye, Monitor, ShoppingBag, Sun } from "lucide-react";
import ledStage from "@/assets/images/hero/led-stage.webp";
import ledFacade from "@/assets/images/hero/led-facade.webp";
import { SiteImage } from "@/components/site/SiteImage";
import { useText } from "@/components/site/products/text";
import { getLedSpecs, type LedPrefill } from "@/lib/led";
import { BTN, GRADIENT, SectionHead } from "./shared";

export function LedScreens({ onQuote }: { onQuote: (p: Partial<LedPrefill>) => void }) {
  const { L } = useText();
  const s = getLedSpecs();

  const screens = [
    {
      venue: "indoor" as const,
      id: s.indoor.id,
      icon: Monitor,
      tag: L("Indoor", "室内"),
      photo: ledStage.src,
      alt: "Indoor stage with a large green LED screen above a crowd",
      title: "Ultra-HD 2.5mm Indoor Stage & Event LED Screen",
      text: L(
        "Die-cast magnesium cabinets with an ultra-smooth refresh rate — sharp, flicker-free images even up close and on camera.",
        "压铸镁合金箱体，刷新率极高——近距离和镜头前也清晰无闪烁。",
      ),
      specs: [
        [s.indoor.pitch, L("Pixel pitch", "点间距")],
        [s.indoor.refresh, L("Refresh", "刷新率")],
        [s.indoor.brightness, L("Brightness", "亮度")],
        [s.indoor.cabinet, L("Die-cast cabinet", "压铸箱体")],
      ],
      best: [
        L("Conferences", "会议"),
        L("Church services", "教堂礼拜"),
        L("Weddings", "婚礼"),
        L("Stage backdrops", "舞台背景"),
        L("Exhibitions", "展览"),
      ],
    },
    {
      venue: "outdoor" as const,
      id: s.outdoor.id,
      icon: Sun,
      tag: L("Outdoor", "室外"),
      photo: ledFacade.src,
      alt: "Outdoor LED video wall on a building facade at night",
      title: "Perimeter & Arena Outdoor Waterproof LED Video Wall (4.8mm)",
      text: L(
        "IP65 weatherproof panels with ultra-bright output that stays readable in direct sunlight.",
        "IP65 防水面板，超高亮度，在阳光直射下依然清晰可读。",
      ),
      specs: [
        [s.outdoor.pitch, L("Pixel pitch", "点间距")],
        [s.outdoor.brightness, L("Brightness", "亮度")],
        [s.outdoor.rating, L("Front rating", "前防护等级")],
        [s.outdoor.angle, L("Viewing angle", "可视角度")],
      ],
      best: [
        L("Festivals", "音乐节"),
        L("Stadium perimeters", "场馆围栏"),
        L("Building facades", "建筑外墙"),
        L("Outdoor advertising", "户外广告"),
        L("Open-air events", "露天活动"),
      ],
    },
  ];

  return (
    <section id="screens" aria-labelledby="screens-title" className="scroll-mt-20">
      <div className="mx-auto w-[min(1200px,100%-40px)] lg:w-[min(1200px,100%-48px)]">
        <SectionHead
          id="screens-title"
          eyebrow={L("Choose your screen", "选择您的大屏")}
          title={L("Indoor or outdoor?", "室内还是室外？")}
          sub={L(
            "Two screen types, each built for its environment. Both are available to rent for events or to buy for permanent installations.",
            "两种大屏，各自适配不同环境。均可租用于活动，或购买用于固定安装。",
          )}
        />
        <div className="mt-8 grid items-stretch gap-6 lg:mt-14 lg:grid-cols-2">
          {screens.map((sc) => (
            <article
              key={sc.venue}
              className="led-hover led-card-border flex flex-col rounded-[32px] border border-[var(--c-border)] bg-[var(--c-surface)] p-2 transition-colors"
            >
              <div className="relative h-[220px] overflow-hidden rounded-3xl bg-[#0b1512] lg:h-[300px]">
                <SiteImage
                  src={sc.photo}
                  alt={sc.alt}
                  sizes="(min-width: 1024px) 592px, 100vw"
                  className="led-media h-full w-full object-cover"
                />
                <span className="absolute left-4 top-4 inline-flex h-8 items-center gap-1.5 rounded-full bg-white px-3 text-[11px] font-bold uppercase tracking-[.1em] text-[#0b1512]">
                  <sc.icon aria-hidden="true" className="h-3.5 w-3.5" />
                  {sc.tag}
                </span>
                <div className="absolute bottom-4 left-4 flex gap-2 text-xs font-medium text-white">
                  {[
                    [L("Rent", "租赁"), "#F59E0B"],
                    [L("Buy", "购买"), "#2E9A3C"],
                  ].map(([label, dot]) => (
                    <span
                      key={label}
                      className="inline-flex h-7 items-center gap-1.5 rounded-full border border-white/[.18] bg-[#0b1512]/50 px-3 backdrop-blur-[14px]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full" style={{ background: dot }} />
                      {label}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-1 flex-col gap-[18px] px-3 pb-3 pt-6 lg:px-5 lg:pb-5">
                <h3 className="font-hero text-[19px] font-bold leading-tight lg:text-[22px] lg:leading-[1.25]">
                  {sc.title}
                </h3>
                <p className="text-[15px] leading-[1.6] text-[var(--c-muted)]">{sc.text}</p>
                <dl className="grid grid-cols-2 divide-x divide-[var(--c-border)] overflow-hidden rounded-[18px] bg-[var(--c-surface-2)] lg:grid-cols-4">
                  {sc.specs.map(([value, label], i) => (
                    <div
                      key={label}
                      className={`px-4 py-3.5 ${i >= 2 ? "border-t border-[var(--c-border)] lg:border-t-0" : ""} ${i === 2 ? "!border-l-0 lg:!border-l" : ""}`}
                    >
                      <dd className="font-hero text-base font-bold">{value}</dd>
                      <dt className="mt-0.5 text-[11px] text-[var(--c-subtle)]">{label}</dt>
                    </div>
                  ))}
                </dl>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[.12em] text-[var(--c-subtle)]">
                    {L("Best for", "适用于")}
                  </p>
                  <ul className="mt-2.5 flex flex-wrap gap-2">
                    {sc.best.map((b) => (
                      <li
                        key={b}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--c-border)] px-3 py-1.5 text-[13px]"
                      >
                        <Check aria-hidden="true" className="h-3.5 w-3.5 text-[var(--c-accent)]" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-auto flex gap-2.5 pt-2">
                  <a
                    href="#quote"
                    onClick={(e) => {
                      e.preventDefault();
                      onQuote({ mode: "rent", venue: sc.venue, product: sc.id });
                    }}
                    className={`${BTN} h-[50px] flex-1 hover:brightness-110 ${GRADIENT}`}
                  >
                    <Calendar aria-hidden="true" className="h-4 w-4" />
                    <span className="lg:hidden">{L("Rent", "租用")}</span>
                    <span className="hidden lg:inline">{L("Rent this screen", "租用此大屏")}</span>
                  </a>
                  <a
                    href="#quote"
                    onClick={(e) => {
                      e.preventDefault();
                      onQuote({ mode: "buy", venue: sc.venue, product: sc.id });
                    }}
                    className={`${BTN} h-[50px] flex-1 bg-[var(--c-surface-2)] hover:bg-[var(--c-border)]`}
                  >
                    <ShoppingBag aria-hidden="true" className="h-4 w-4" />
                    {L("Buy quote", "购买报价")}
                  </a>
                  <Link
                    href={`/products/${encodeURIComponent(sc.id)}`}
                    aria-label={L("Quick view", "快速查看")}
                    className="grid h-[50px] w-[50px] shrink-0 place-items-center rounded-[14px] border border-[var(--c-border)] transition hover:bg-[var(--c-surface-2)]"
                  >
                    <Eye aria-hidden="true" className="h-[18px] w-[18px]" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
