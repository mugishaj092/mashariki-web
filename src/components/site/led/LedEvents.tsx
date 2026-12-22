"use client";

import {
  ArrowUpRight,
  Church,
  Heart,
  Mic,
  Music,
  Rocket,
  Store,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import ledStage from "@/assets/images/hero/led-stage.webp";
import stadium from "@/assets/images/hero/stadium-led.webp";
import { SiteImage } from "@/components/site/SiteImage";
import { useText } from "@/components/site/products/text";
import type { LedPrefill } from "@/lib/led";
import { GRADIENT, SectionHead } from "./shared";

interface Tile {
  key: string;
  icon: LucideIcon;
  title: [string, string];
  text: [string, string];
  prefill: Partial<LedPrefill>;
  photo?: string;
  alt?: string;
}

export function LedEvents({ onQuote }: { onQuote: (p: Partial<LedPrefill>) => void }) {
  const { L, zh } = useText();
  const pick = (v: [string, string]) => (zh ? v[1] : v[0]);

  const concerts: Tile = {
    key: "concert",
    icon: Music,
    title: ["Concerts & festivals", "演唱会与音乐节"],
    text: [
      "Huge, bright backdrops and side screens that the back row can see — indoor halls or open-air stages.",
      "巨大明亮的背景屏和侧屏，后排观众也看得清——室内礼堂或露天舞台皆可。",
    ],
    prefill: { mode: "rent", type: "concert" },
    photo: ledStage.src,
    alt: "Concert stage with a giant LED backdrop and coloured lights",
  };
  const sports: Tile = {
    key: "sports",
    icon: Trophy,
    title: ["Sports & stadiums", "体育赛事与场馆"],
    text: [
      "Perimeter boards and giant replay walls with IP65 outdoor panels.",
      "围栏屏和巨型回放屏，采用 IP65 户外面板。",
    ],
    prefill: { mode: "rent", type: "sports" },
    photo: stadium.src,
    alt: "Floodlit stadium with an LED video wall",
  };
  const plain: Tile[] = [
    {
      key: "conference",
      icon: Mic,
      title: ["Conferences", "会议"],
      text: [
        "Crisp slides and speaker close-ups, flicker-free on camera.",
        "幻灯片清晰，演讲者特写在镜头前无闪烁。",
      ],
      prefill: { mode: "rent", type: "conference" },
    },
    {
      key: "wedding",
      icon: Heart,
      title: ["Weddings & ceremonies", "婚礼与庆典"],
      text: [
        "Live feeds, photo loops and messages for your guests.",
        "为宾客呈现实时画面、照片循环与祝福留言。",
      ],
      prefill: { mode: "rent", type: "wedding" },
    },
  ];
  const small: Tile[] = [
    {
      key: "church",
      icon: Church,
      title: ["Church events", "教堂活动"],
      text: ["Clear lyrics and live video for every seat.", "每个座位都能看清歌词与现场视频。"],
      prefill: { mode: "rent", type: "church" },
    },
    {
      key: "shop",
      icon: Store,
      title: ["Shops & facades", "店面与外墙"],
      text: ["Permanent screens that turn heads on the street.", "让街上行人驻足的固定大屏。"],
      prefill: { mode: "buy", type: "shop" },
    },
    {
      key: "exhibition",
      icon: Rocket,
      title: ["Launches & exhibitions", "发布会与展览"],
      text: ["Showcase products with bold, bright visuals.", "以醒目明亮的画面展示产品。"],
      prefill: { mode: "rent", type: "exhibition" },
    },
  ];

  const click = (t: Tile) => (e: React.MouseEvent) => {
    e.preventDefault();
    onQuote(t.prefill);
  };

  const photoTile = (t: Tile, className: string, big: boolean) => (
    <a
      key={t.key}
      href="#quote"
      onClick={click(t)}
      className={`led-hover group relative isolate block overflow-hidden rounded-[28px] bg-[#0b1512] text-white ${className}`}
    >
      <SiteImage
        src={t.photo}
        alt={t.alt}
        sizes="(min-width: 1024px) 588px, 100vw"
        className="led-media absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(11,21,18,.2)_0%,rgba(11,21,18,.1)_35%,rgba(11,21,18,.9)_100%)]"
      />
      <span className="absolute left-5 top-5 grid h-[46px] w-[46px] place-items-center rounded-[14px] border border-white/[.18] bg-white/[.14] backdrop-blur-[14px]">
        <t.icon aria-hidden="true" className="h-5 w-5" />
      </span>
      <span className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white text-[#0b1512]">
        <ArrowUpRight aria-hidden="true" className="h-[18px] w-[18px]" />
      </span>
      <span className="absolute inset-x-6 bottom-6 flex flex-col gap-2">
        <h3
          className={`font-hero font-bold ${big ? "text-[22px] lg:text-2xl" : "text-xl lg:text-2xl"}`}
        >
          {pick(t.title)}
        </h3>
        <span className="max-w-[480px] text-sm leading-[1.55] text-white/80">{pick(t.text)}</span>
      </span>
    </a>
  );

  return (
    <section id="events" aria-labelledby="events-title" className="scroll-mt-20">
      <div className="mx-auto w-[min(1200px,100%-40px)] lg:w-[min(1200px,100%-48px)]">
        <SectionHead
          id="events-title"
          eyebrow={L("Events we power", "我们支持的活动")}
          title={L("Made for every kind of moment.", "为每一个精彩时刻而生。")}
          sub={L(
            "From a 200-seat conference room to a packed stadium — tell us the occasion and we'll match the screen.",
            "从 200 座的会议室到座无虚席的体育场——告诉我们场合，我们为您匹配大屏。",
          )}
        />
        <div className="mt-8 grid gap-6 lg:mt-14 lg:h-[600px] lg:grid-cols-2">
          {photoTile(concerts, "h-[240px] lg:h-auto", true)}
          <div className="grid gap-6 lg:grid-rows-[288px_1fr]">
            {photoTile(sports, "h-[240px] lg:h-auto", false)}
            <div className="grid gap-6 lg:grid-cols-2">
              {plain.map((t) => (
                <a
                  key={t.key}
                  href="#quote"
                  onClick={click(t)}
                  className="led-lift relative flex h-[168px] flex-col justify-end gap-2 rounded-[28px] border border-[var(--c-border)] bg-[var(--c-surface)] p-6 hover:border-[var(--c-accent)] lg:h-auto"
                >
                  <span
                    className={`absolute left-5 top-5 grid h-[46px] w-[46px] place-items-center rounded-[14px] ${GRADIENT}`}
                  >
                    <t.icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <span className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full border border-[var(--c-border)]">
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <h3 className="font-hero text-xl font-bold">{pick(t.title)}</h3>
                  <span className="text-[13px] leading-[1.5] text-[var(--c-muted)]">
                    {pick(t.text)}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
        <ul className="mt-6 grid gap-4 lg:grid-cols-3">
          {small.map((t) => (
            <li key={t.key}>
              <a
                href="#quote"
                onClick={click(t)}
                className="led-lift flex items-center gap-4 rounded-[22px] border border-[var(--c-border)] bg-[var(--c-surface)] p-5 hover:border-[var(--c-accent)]"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[14px] bg-[var(--c-surface-2)] text-[var(--c-accent)]">
                  <t.icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <span>
                  <h3 className="text-[15px] font-semibold">{pick(t.title)}</h3>
                  <span className="mt-0.5 block text-[13px] leading-[1.5] text-[var(--c-muted)]">
                    {pick(t.text)}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
