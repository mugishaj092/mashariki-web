"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import { Check, ChevronRight, MapPin } from "lucide-react";
import glassPendants from "@/assets/images/hero/glass-pendants.webp";
import ledStage from "@/assets/images/hero/led-stage.webp";
import { Eyebrow, GRADIENT, WhatsAppGlyph } from "@/components/site/led/shared";
import { useText } from "@/components/site/products/text";
import { SiteImage } from "@/components/site/SiteImage";
import { pick } from "@/lib/brand-pages";
import { SHOWROOM } from "@/lib/home-content";
import { useI18n } from "@/lib/i18n/i18n";
import { waLink } from "@/lib/led";

type Text = [en: string, zh: string];

// Titles and descriptions come from SHOWROOM.floors (same order). The photos are stand-ins
// until there are real ones from inside each floor, so `alt` says what they actually show.
const FLOORS: { id: number; short: Text; items: Text[]; image: string; alt: Text }[] = [
  {
    id: 1,
    short: ["Green Energy & LED Screens", "绿色能源与 LED 屏"],
    items: [
      ["PV panels", "光伏板"],
      ["Energy storage", "储能系统"],
      ["Solar lights", "太阳能灯具"],
      ["Indoor LED screens", "室内 LED 屏"],
      ["Outdoor LED screens", "室外 LED 屏"],
    ],
    image: ledStage.src,
    alt: ["LED screen and stage lights at an event", "活动现场的 LED 屏幕与舞台灯光"],
  },
  {
    id: 2,
    short: ["Home Lifestyle & Lighting", "居家生活与灯具"],
    items: [
      ["Ceiling & pendant lamps", "吸顶灯与吊灯"],
      ["Downlights & spotlights", "筒灯与射灯"],
      ["Garden & underground lights", "庭院灯与地插灯"],
      ["Wall washers & linear lights", "洗墙灯与线条灯"],
      ["Floor tiles & flooring", "地砖与地板"],
      ["Bathroom fixtures", "卫浴洁具"],
    ],
    image: glassPendants.src,
    alt: ["Coloured glass pendant lamps", "彩色玻璃吊灯"],
  },
  {
    id: 3,
    short: ["Comprehensive Service Area", "综合服务区"],
    items: [
      ["Design", "设计"],
      ["Construction", "施工"],
      ["Procurement", "采购"],
      ["Design consultations", "设计咨询"],
      ["Business consultations", "商务洽谈"],
    ],
    image: "/images/hq-building.jpg",
    alt: ["Front of the Mashariki Life building in Muhima", "Muhima 的 Mashariki Life 大楼正面"],
  },
];

// Top to bottom, like the building.
const STACK = [...FLOORS].reverse();

const VISIT = "Hi, I'd like to visit your Muhima showroom.";

/** `/#showroom?floor=2` or `/?floor=2#showroom` */
function floorFromAddress(): number | null {
  const { hash, search } = window.location;
  if (!hash.startsWith("#showroom")) return null;
  const query = hash.includes("?") ? hash.slice(hash.indexOf("?")) : search;
  const floor = Number(new URLSearchParams(query).get("floor"));
  return FLOORS.some((f) => f.id === floor) ? floor : null;
}

const fade = (order: number) => ({ "--i": order }) as CSSProperties;

export function ShowroomFloors() {
  const { language } = useI18n();
  const { L } = useText();
  const [active, setActive] = useState(1);
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const tabs = useRef(new Map<number, HTMLButtonElement>());

  useEffect(() => {
    const open = () => {
      const floor = floorFromAddress();
      if (!floor) return;
      setActive(floor);
      // The fragment is not an element id once it carries a query, so scroll by hand.
      sectionRef.current?.scrollIntoView({ block: "start" });
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);

  const choose = useCallback((id: number) => {
    setActive(id);
    const card = cardRef.current;
    if (!card || window.matchMedia("(min-width: 64rem)").matches) return;
    const { top, bottom } = card.getBoundingClientRect();
    if (top >= 0 && bottom <= window.innerHeight) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    card.scrollIntoView({ block: "nearest", behavior: calm ? "auto" : "smooth" });
  }, []);

  const onKeyDown = (event: KeyboardEvent) => {
    const step = event.key === "ArrowUp" ? -1 : event.key === "ArrowDown" ? 1 : 0;
    if (!step) return;
    event.preventDefault();
    const at = STACK.findIndex((f) => f.id === active);
    const next = STACK[(at + step + STACK.length) % STACK.length].id;
    setActive(next);
    tabs.current.get(next)?.focus();
  };

  const floor = FLOORS[active - 1];
  const info = SHOWROOM.floors[active - 1];
  const code = info.level;

  return (
    <section
      ref={sectionRef}
      id="showroom"
      aria-labelledby="showroom-title"
      className="home-ui px-5 py-16 lg:py-[120px]"
    >
      <div className="mx-auto grid w-full max-w-[1200px] gap-6 lg:grid-cols-[minmax(0,440px)_minmax(0,1fr)] lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-x-12">
        <div className="flex flex-col gap-6 lg:row-start-2">
          <Eyebrow>{pick(SHOWROOM.eyebrow, language)}</Eyebrow>
          <h2
            id="showroom-title"
            className="font-hero text-4xl font-bold leading-[1.04] tracking-[-.035em] lg:text-[52px]"
          >
            {L("Three floors.", "三层展厅。")}
            <br />
            {L("One stop.", "一站搞定。")}
          </h2>
          <p className="flex gap-3 text-[15px] leading-[1.55] text-[var(--c-muted)] lg:text-base">
            <MapPin
              aria-hidden="true"
              className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[var(--c-accent)]"
            />
            {pick(SHOWROOM.address, language)}
          </p>
          <div
            role="tablist"
            aria-orientation="vertical"
            aria-label={L("Showroom floors", "展厅楼层")}
            onKeyDown={onKeyDown}
            className="flex flex-col gap-2.5"
          >
            {STACK.map(({ id, short }) => {
              const on = id === active;
              return (
                <button
                  key={id}
                  ref={(node) => {
                    if (node) tabs.current.set(id, node);
                    else tabs.current.delete(id);
                  }}
                  type="button"
                  role="tab"
                  id={`floor-tab-${id}`}
                  aria-selected={on}
                  aria-controls="floor-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => choose(id)}
                  className="sr-tab flex w-full items-center gap-4 rounded-[20px] py-3 pl-3 pr-[18px] text-left"
                >
                  <span
                    className={`grid h-[52px] w-[52px] shrink-0 place-items-center rounded-[14px] font-hero text-base font-bold ${
                      on ? GRADIENT : "bg-[var(--c-surface-2)] text-[var(--c-muted)]"
                    }`}
                  >
                    {SHOWROOM.floors[id - 1].level}
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span
                      className={`text-[11px] font-semibold uppercase tracking-[.1em] ${
                        on ? "text-[var(--c-accent)]" : "text-[var(--c-subtle)]"
                      }`}
                    >
                      {L(`Floor ${id}`, `${id} 层`)}
                    </span>
                    <span className="sr-tab__name text-[15px] font-semibold leading-tight">
                      {L(...short)}
                    </span>
                  </span>
                  <span className="sr-tab__chevron grid h-8 w-8 shrink-0 place-items-center rounded-full">
                    <ChevronRight aria-hidden="true" className="h-4 w-4" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          ref={cardRef}
          role="tabpanel"
          id="floor-panel"
          aria-labelledby={`floor-tab-${active}`}
          className="relative isolate flex min-h-[460px] scroll-my-20 flex-col justify-between gap-6 overflow-hidden rounded-[32px] bg-[#0b1512] p-3 text-white shadow-[0_30px_60px_-22px_rgba(0,0,0,.18)] lg:col-start-2 lg:row-span-4 lg:row-start-1 lg:min-h-[600px] lg:self-center lg:p-6"
        >
          {FLOORS.map((f) => (
            <SiteImage
              key={f.id}
              src={f.image}
              alt={f.id === active ? L(...f.alt) : ""}
              aria-hidden={f.id !== active}
              sizes="(min-width: 1024px) 712px, 100vw"
              className={`absolute inset-0 -z-20 h-full w-full object-cover transition-[opacity,transform] duration-[400ms] ease-[cubic-bezier(.65,0,.35,1)] motion-reduce:transition-none ${
                f.id === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
              }`}
            />
          ))}
          <span
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(11,21,18,.35)_0%,rgba(11,21,18,0)_30%,rgba(11,21,18,.1)_45%,rgba(11,21,18,.94)_100%)]"
          />
          <span
            key={`code-${active}`}
            aria-hidden="true"
            className="sr-fade absolute right-6 top-2 -z-10 font-hero text-[120px] font-bold leading-none tracking-[-.06em] text-white/10 lg:right-8 lg:text-[180px]"
          >
            {code}
          </span>

          <p className="m-1 inline-flex items-center gap-2.5 self-start rounded-full border border-white/[.18] bg-[#0b1512]/50 py-2 pl-2 pr-4 text-[13px] font-semibold backdrop-blur-[14px] lg:m-0">
            <span
              className={`grid h-7 w-7 place-items-center rounded-full text-[11px] ${GRADIENT}`}
            >
              {code}
            </span>
            {L(`Floor ${active} of 3`, `第 ${active} 层，共 3 层`)}
          </p>

          <div className="rounded-3xl border border-white/[.14] bg-[#0b1512]/50 p-[18px] backdrop-blur-[18px] lg:p-7">
            <div key={active} className="flex flex-col gap-3.5">
              <h3
                style={fade(0)}
                className="sr-fade font-hero text-[21px] font-bold leading-[1.2] tracking-[-.015em] lg:text-[28px]"
              >
                {pick(info.name, language)}
              </h3>
              <p
                style={fade(1)}
                className="sr-fade text-sm leading-[1.6] text-white/75 lg:text-[15px]"
              >
                {pick(info.text, language)}
              </p>
              <ul
                style={fade(2)}
                aria-label={L("On this floor", "本层展示")}
                className="sr-fade flex flex-wrap gap-2"
              >
                {floor.items.map((item) => (
                  <li
                    key={item[0]}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/[.16] bg-white/10 px-3 py-1.5 text-[13px] font-medium"
                  >
                    <Check aria-hidden="true" className="h-3.5 w-3.5 text-[#5FCB73]" />
                    {L(...item)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2.5 md:flex-row md:flex-wrap lg:row-start-3">
          <a
            href={SHOWROOM.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex h-12 items-center justify-center gap-2.5 rounded-full px-5 text-[15px] font-semibold transition hover:brightness-125 ${GRADIENT}`}
          >
            <MapPin aria-hidden="true" className="h-4 w-4" />
            {pick(SHOWROOM.directions, language)}
          </a>
          <a
            href={waLink(VISIT)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full border border-[var(--c-border-strong)] px-5 text-[15px] font-semibold transition hover:bg-[var(--c-surface-2)]"
          >
            <WhatsAppGlyph className="h-4 w-4 text-[#1DA851]" />
            {L("Book a visit", "预约参观")}
          </a>
        </div>
      </div>
    </section>
  );
}
