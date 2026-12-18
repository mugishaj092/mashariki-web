"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  BatteryCharging,
  Bath,
  Building2,
  Car,
  Lamp,
  MonitorPlay,
  MoonStar,
  PaintRoller,
  Sun,
  UtilityPole,
  WashingMachine,
  Wrench,
} from "lucide-react";
import { useI18n } from "@/lib/i18n/i18n";
import { SiteImage } from "@/components/site/SiteImage";

// Routes, photos and offering icons (one per offer, in the same order); the words live in the translation files under home.sectors.
// The photos are placeholders until real project photos arrive.
const SECTORS = [
  { image: "green-energy", href: "/solutions", icons: [Sun, BatteryCharging, Car, Wrench] },
  {
    image: "landscape-lighting",
    href: "/projects",
    icons: [MoonStar, UtilityPole, Building2, MonitorPlay],
  },
  { image: "quality-home", href: "/products", icons: [Lamp, PaintRoller, Bath, WashingMachine] },
] as const;

// One grid per row, rearranged by width: stacked on phones, photo beside the title
// from 640px, and title / details / photo in one line from 900px.
const ROW = [
  "grid items-center gap-x-3.5 gap-y-4 py-7",
  "grid-cols-[minmax(0,1fr)_auto] [grid-template-areas:'photo_photo'_'name_explore'_'details_details']",
  "min-[640px]:grid-cols-[minmax(0,1fr)_240px] min-[640px]:grid-rows-[auto_1fr_auto] min-[640px]:items-start min-[640px]:gap-y-6 min-[640px]:py-10 min-[640px]:[grid-template-areas:'name_photo'_'explore_photo'_'details_details']",
  "min-[900px]:grid-cols-[clamp(240px,26vw,330px)_minmax(0,1fr)_280px] min-[900px]:grid-rows-[auto_1fr] min-[900px]:gap-x-0 min-[900px]:gap-y-7 min-[900px]:[grid-template-areas:'name_details_photo'_'explore_details_photo']",
  "min-[1200px]:grid-cols-[330px_minmax(0,1fr)_380px_minmax(0,1fr)_340px] min-[1200px]:[grid-template-areas:'name_._details_._photo'_'explore_._details_._photo']",
].join(" ");

const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-[6px] focus-visible:outline-[var(--built-accent)]";

function SectorRow({ index }: { index: number }) {
  const { t } = useI18n();
  const sector = SECTORS[index];
  const text = (field: string) => t(`home.sectors.items.${index}.${field}`);
  const nameId = `sector-${sector.image}-link`;

  return (
    <li className="border-t border-[var(--built-border-strong)] last:[&>a]:pb-0">
      <Link href={sector.href} aria-labelledby={nameId} className={`group ${ROW} ${FOCUS}`}>
        <h3 className="font-hero text-[26px] font-bold leading-[1.12] tracking-[-0.02em] [grid-area:name] min-[640px]:text-[clamp(32px,3.4vw,44px)] min-[640px]:leading-[1.05] min-[640px]:tracking-[-0.025em]">
          {text("title")}
        </h3>

        <span className="flex items-center gap-3.5 self-center [grid-area:explore] min-[640px]:self-start">
          <span
            aria-hidden="true"
            className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-colors duration-200 group-hover:border-transparent group-hover:bg-[linear-gradient(90deg,#005a2c,#003a19)] group-hover:text-white group-focus-visible:border-transparent group-focus-visible:bg-[linear-gradient(90deg,#005a2c,#003a19)] group-focus-visible:text-white min-[640px]:h-12 min-[640px]:w-12 ${
              // Touch screens have no hover, so phones show the first button filled.
              index === 0
                ? "border-[var(--built-border-strong)] max-[639px]:border-transparent max-[639px]:bg-[linear-gradient(90deg,#005a2c,#003a19)] max-[639px]:text-white"
                : "border-[var(--built-border-strong)]"
            }`}
          >
            <ArrowUpRight size={18} strokeWidth={1.8} absoluteStrokeWidth />
          </span>
          <span
            id={nameId}
            className="text-sm font-semibold text-[var(--built-muted)] transition-colors duration-200 group-hover:text-[var(--built-accent)] group-focus-visible:text-[var(--built-accent)] max-[639px]:sr-only"
          >
            {t("home.sectors.explore")} <span className="sr-only">{text("title")}</span>
          </span>
        </span>

        <div className="flex flex-col gap-4 [grid-area:details] min-[900px]:gap-[22px] min-[900px]:px-6 min-[1200px]:px-0">
          <p className="text-sm leading-[1.65] text-[var(--built-muted)] min-[640px]:text-[15px]">
            {text("text")}
          </p>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-[13px] font-medium leading-4 min-[1200px]:grid-cols-[1fr_1.15fr]">
            {sector.icons.map((Icon, i) => (
              <li key={i} className="flex gap-2">
                <Icon aria-hidden="true" className="h-4 w-4 shrink-0 text-[var(--built-accent)]" />
                {text(`offers.${i}`)}
              </li>
            ))}
          </ul>
        </div>

        <span className="block h-[200px] overflow-hidden rounded-[14px] [grid-area:photo] min-[640px]:h-[180px] min-[900px]:h-[200px] min-[1200px]:h-[240px]">
          <SiteImage
            sizes="(min-width: 900px) 33vw, 100vw"
            src={`/images/sectors/${sector.image}.webp`}
            alt={text("imageAlt")}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.03] group-focus-visible:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-focus-visible:scale-100"
          />
        </span>
      </Link>
    </li>
  );
}

export function Sectors() {
  const { t } = useI18n();

  return (
    <section
      aria-labelledby="sectors-title"
      className="built-ui bg-[var(--built-bg)] px-5 py-10 text-[var(--built-text)] min-[900px]:px-10 min-[900px]:py-14"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="flex items-center gap-3.5 text-xs min-[900px]:text-[13px]">
          <p className="font-medium text-[var(--built-muted)]">{t("home.sectors.label")}</p>
          <span aria-hidden="true" className="h-px flex-1 bg-[var(--built-border)]" />
        </div>

        <div className="mt-7 flex flex-col gap-4 min-[900px]:mt-12 min-[900px]:flex-row min-[900px]:items-end min-[900px]:justify-between min-[900px]:gap-12">
          <h2
            id="sectors-title"
            className="max-w-[620px] font-hero text-[32px] font-bold leading-[1.12] tracking-[-0.02em] min-[900px]:text-[42px] min-[900px]:leading-[1.08] min-[900px]:tracking-[-0.025em] min-[1200px]:text-[52px]"
          >
            {t("home.sectors.title")}
          </h2>
          <p className="max-w-[420px] text-[15px] leading-[1.65] text-[var(--built-muted)] min-[900px]:text-base">
            {t("home.sectors.intro")}
          </p>
        </div>

        <ol className="mt-10 min-[900px]:mt-[72px]">
          {SECTORS.map((sector, i) => (
            <SectorRow key={sector.image} index={i} />
          ))}
        </ol>
      </div>
    </section>
  );
}
