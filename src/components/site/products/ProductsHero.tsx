"use client";

import {
  ArrowRight,
  ArrowUpRight,
  Search,
  ShieldCheck,
  TrendingUp,
  Calendar,
  Wrench,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { GRADIENT, useText } from "./text";
import Link from "next/link";
import { SiteImage } from "@/components/site/SiteImage";

const TILES = [
  {
    slug: "led-screens",
    image: "/images/concert-stage.jpg",
    en: "LED Screens",
    zh: "LED大屏",
    short: { en: "LED Screens", zh: "LED大屏" },
    modes: { en: "Buy · Rent", zh: "购买 · 租赁" },
  },
  {
    slug: "solar-energy-storage",
    image: "/images/green-energy-solar.jpg",
    en: "Solar & Energy Storage",
    zh: "太阳能与储能",
    short: { en: "Solar & Storage", zh: "太阳能与储能" },
    modes: { en: "Buy", zh: "购买" },
  },
  {
    slug: "stage-event-lights",
    image: "/images/stage-rigging.jpg",
    en: "Stage & Event Lights",
    zh: "舞台与活动灯光",
    short: { en: "Stage Lights", zh: "舞台灯光" },
    modes: { en: "Buy · Rent", zh: "购买 · 租赁" },
  },
  {
    slug: "bathroom-sanitary",
    image: "/images/luxury_vanity_suite.jpg",
    en: "Bathroom & Sanitary",
    zh: "卫浴洁具",
    short: { en: "Bathroom", zh: "卫浴" },
    modes: { en: "Buy", zh: "购买" },
  },
] as const;

const POPULAR = ["LED screen rental", "Hybrid inverter", "Moving head lights", "Mirror cabinet"];
const POPULAR_ZH = ["LED大屏租赁", "混合逆变器", "摇头灯", "镜柜"];

export function ProductsHero({
  total,
  hrefFor,
  onSearch,
  onCategory,
}: {
  total: number;
  hrefFor: (slug: string) => string;
  /** Runs the search and scrolls to the results. */
  onSearch: (query: string) => void;
  onCategory: (slug: string | null) => void;
}) {
  const { zh, L } = useText();
  const [query, setQuery] = useState("");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    onSearch(query.trim());
  };

  const trust = [
    { icon: ShieldCheck, text: L("Outright purchase with warranty", "正品直购，原厂质保") },
    { icon: Calendar, text: L("LED screen event rentals", "LED大屏活动租赁") },
    { icon: Wrench, text: L("On-site technicians & setup in Rwanda", "卢旺达本地现场技术与安装") },
  ];

  return (
    <div className="-mt-16 p-2.5 lg:p-4">
      <section
        aria-labelledby="products-title"
        className="relative isolate overflow-hidden rounded-[28px] border border-[var(--c-border)] bg-[var(--c-surface)] lg:rounded-[32px]"
      >
        {/* Soft glows and faint column lines */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-40 -top-40 h-[560px] w-[760px] rounded-full bg-[#2e9a3c]/[.16] blur-[200px]" />
          <div className="absolute -bottom-48 -right-40 h-[600px] w-[700px] rounded-full bg-[#005a2c]/[.14] blur-[200px]" />
          <div className="absolute inset-0 hidden bg-[repeating-linear-gradient(90deg,var(--c-border)_0,var(--c-border)_1px,transparent_1px,transparent_200px)] opacity-60 lg:block" />
        </div>
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-[100px] hidden h-px bg-[var(--c-text)] opacity-[.12] xl:block"
        />

        <div className="mx-auto w-full max-w-[1200px] px-5 pb-7 pt-28 lg:px-8 lg:pb-14 lg:pt-[128px] xl:px-0">
          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_504px] lg:gap-14">
            <div className="flex min-w-0 flex-col gap-5">
              <p className="inline-flex h-8 w-fit items-center gap-2.5 rounded-full border border-[var(--c-border)] bg-[var(--c-surface-2)] pl-1 pr-3.5 text-[13px]">
                <span
                  className={`flex h-6 items-center rounded-full px-2.5 text-[11px] font-semibold ${GRADIENT}`}
                >
                  {L(`${total} products`, `${total} 款产品`)}
                </span>
                <span className="font-medium text-[var(--c-muted)]">
                  <span className="hidden lg:inline">
                    {L("Products & Equipment · ", "产品与设备 · ")}
                  </span>
                  {L("Buy or rent", "购买或租赁")}
                </span>
              </p>

              <h1
                id="products-title"
                className="font-hero text-4xl font-bold leading-[1.02] tracking-[-.04em] lg:text-[64px]"
              >
                <span className="block">{L("Buy the hardware.", "购买硬件。")}</span>
                <span className="block text-[var(--c-accent)]">
                  {L("Rent the screens.", "租用大屏。")}
                </span>
              </h1>

              <p className="max-w-[540px] text-[15px] leading-[1.55] text-[var(--c-muted)] lg:text-[17px]">
                {L(
                  "Solar storage, lighting, sanitary ware and smart municipal equipment to buy outright — plus indoor & outdoor LED screens to rent for your event.",
                  "太阳能储能、灯光、卫浴洁具和智慧市政设备可直接购买 — 室内外 LED 大屏可租用于您的活动。",
                )}
              </p>

              <form
                onSubmit={submit}
                role="search"
                className="flex h-14 w-full items-center gap-2 rounded-full border border-[var(--c-border-strong)] bg-[var(--c-surface)] pl-5 pr-1.5 focus-within:border-[var(--c-accent)] shadow-[0_16px_36px_-12px_rgba(0,0,0,.06)] lg:h-16 lg:max-w-[600px]"
              >
                <Search
                  aria-hidden="true"
                  className="h-[18px] w-[18px] shrink-0 text-[var(--c-subtle)]"
                />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={L("What are you looking for?", "您在找什么？")}
                  aria-label={L("Search products", "搜索产品")}
                  className="p-input h-full min-w-0 flex-1 bg-transparent text-[15px] placeholder:text-[var(--c-subtle)] focus:outline-none lg:text-base"
                />
                <button
                  type="submit"
                  aria-label={L("Search", "搜索")}
                  className={`grid h-11 w-11 shrink-0 place-items-center rounded-full font-semibold lg:flex lg:h-[52px] lg:w-auto lg:px-[26px] ${GRADIENT}`}
                >
                  <ArrowRight aria-hidden="true" className="h-5 w-5 lg:hidden" />
                  <span className="hidden lg:inline">{L("Search", "搜索")}</span>
                </button>
              </form>

              <div className="scrollbar-hide -mx-5 flex items-center gap-2 overflow-x-auto px-5 text-xs text-[var(--c-muted)] lg:mx-0 lg:px-0">
                <TrendingUp aria-hidden="true" className="h-4 w-4 shrink-0" />
                <span className="mr-1 hidden shrink-0 lg:inline">{L("Popular:", "热门：")}</span>
                {POPULAR.map((term, i) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => {
                      const value = zh ? POPULAR_ZH[i] : term;
                      setQuery(value);
                      onSearch(value);
                    }}
                    className="h-8 shrink-0 rounded-xl border border-[var(--c-border)] bg-[var(--c-surface-2)] px-3.5 text-[var(--c-text)] hover:border-[var(--c-border-strong)]"
                  >
                    {zh ? POPULAR_ZH[i] : term}
                  </button>
                ))}
              </div>

              <Link
                href="/led-displays"
                className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-[var(--c-accent)] hover:underline"
              >
                {L("Renting? See our LED rental service", "想租用？了解 LED 租赁服务")}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>

            <ul className="grid grid-cols-2 gap-3 lg:gap-4">
              {TILES.map((tile) => (
                <li key={tile.slug}>
                  <a
                    href={hrefFor(tile.slug)}
                    onClick={(e) => {
                      e.preventDefault();
                      onCategory(tile.slug);
                    }}
                    className="p-tile group relative block h-[116px] overflow-hidden rounded-[18px] bg-[#0b1512] shadow-[0_18px_36px_-14px_rgba(0,0,0,.12)] lg:h-[236px] lg:rounded-3xl"
                  >
                    <SiteImage
                      sizes="(min-width: 1024px) 244px, 50vw"
                      src={tile.image}
                      alt=""
                      loading="eager"
                      className="p-tile__img absolute inset-0 h-full w-full object-cover"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgba(0,0,0,.72))]"
                    />
                    <span className="absolute right-2.5 top-2.5 grid h-7 w-7 place-items-center rounded-full bg-white text-[#0b1512] lg:right-3.5 lg:top-3.5 lg:h-9 lg:w-9">
                      <ArrowUpRight
                        aria-hidden="true"
                        className="p-tile__arrow h-3.5 w-3.5 lg:h-4 lg:w-4"
                      />
                    </span>
                    <span className="absolute inset-x-3 bottom-3 text-white lg:inset-x-4 lg:bottom-4">
                      <span className="block font-hero text-sm font-bold leading-tight lg:text-base">
                        <span className="lg:hidden">{zh ? tile.short.zh : tile.short.en}</span>
                        <span className="hidden lg:inline">{zh ? tile.zh : tile.en}</span>
                      </span>
                      <span className="mt-0.5 block text-xs font-medium text-white/75">
                        {zh ? tile.modes.zh : tile.modes.en}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 hidden items-center justify-between gap-6 lg:flex">
            <ul className="flex gap-8">
              {trust.map(({ icon: Icon, text }) => (
                <li
                  key={text}
                  className="flex items-center gap-2.5 text-[13px] font-medium text-[var(--c-muted)]"
                >
                  <span className="grid h-[26px] w-[26px] place-items-center rounded-lg bg-[var(--c-surface-2)] text-[var(--c-accent)]">
                    <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
            <a
              href="#results"
              onClick={(e) => {
                e.preventDefault();
                onCategory(null);
              }}
              className="flex items-center gap-1.5 text-[13px] font-semibold text-[var(--c-accent)] hover:underline"
            >
              {L("View all categories", "查看全部分类")}
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
