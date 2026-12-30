"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Battery,
  Building,
  ChevronLeft,
  ChevronRight,
  Layers,
  Lightbulb,
  MapPin,
  Monitor,
  Radio,
  Sun,
  type LucideIcon,
} from "lucide-react";
import { Eyebrow, GRADIENT } from "@/components/site/led/shared";
import { useText } from "@/components/site/products/text";
import { SiteImage } from "@/components/site/SiteImage";
import { pick } from "@/lib/brand-pages";
import { PROJECTS, type HomeProject, type ProjectCategory } from "@/lib/home-projects";
import { useI18n } from "@/lib/i18n/i18n";

type Filter = "all" | ProjectCategory;

const CATEGORIES: { id: ProjectCategory; en: string; zh: string; icon: LucideIcon }[] = [
  { id: "led-displays", en: "LED Displays", zh: "LED 显示屏", icon: Monitor },
  { id: "lighting", en: "Lighting", zh: "照明", icon: Lightbulb },
  { id: "solar-storage", en: "Solar & Storage", zh: "光伏与储能", icon: Sun },
  { id: "smart-city", en: "Smart City", zh: "智慧城市", icon: Radio },
  { id: "corporate", en: "Corporate", zh: "企业", icon: Building },
];

const SHOWN = PROJECTS.filter((p) => p.featuredOnHome).sort((a, b) => a.order - b.order);

const CHIPS: { id: Filter; en: string; zh: string; icon: LucideIcon; count: number }[] = [
  { id: "all" as const, en: "All projects", zh: "全部项目", icon: Layers, count: SHOWN.length },
  ...CATEGORIES.map((c) => ({ ...c, count: SHOWN.filter((p) => p.category === c.id).length })),
].filter((c) => c.count > 0);

// Where the five other cards sit in the desktop "All" layout.
const AREAS = ["a", "b", "c", "d", "e"];

function filterFromAddress(): Filter {
  const wanted = new URLSearchParams(window.location.search).get("projects");
  return CHIPS.find((c) => c.id === wanted)?.id ?? "all";
}

function ProjectCard({ project, hero }: { project: HomeProject; hero: boolean }) {
  const { language } = useI18n();
  const { L } = useText();
  const category = CATEGORIES.find((c) => c.id === project.category)!;
  // The battery project has its own icon; the chip keeps the sun.
  const Icon = project.slug === "utility-battery-storage" ? Battery : category.icon;

  return (
    <Link href={project.href} className={`sw-card ${hero ? "sw-card--hero" : ""}`}>
      <SiteImage
        src={project.image.src}
        alt={pick(project.image.alt, language)}
        loading={hero ? "eager" : "lazy"}
        sizes={hero ? "(min-width: 75rem) 590px, 100vw" : "(min-width: 75rem) 590px, 50vw"}
        className="sw-img"
      />
      <span aria-hidden="true" className="sw-shade" />

      <span className="flex items-start justify-between gap-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0b1512]/45 py-[7px] pl-[7px] pr-3.5 text-xs font-semibold backdrop-blur-[14px]">
          <span className={`grid h-[22px] w-[22px] place-items-center rounded-full ${GRADIENT}`}>
            <Icon aria-hidden="true" className="h-3 w-3" />
          </span>
          {L(category.en, category.zh)}
        </span>
        <span
          aria-hidden="true"
          className={`sw-arrow grid shrink-0 place-items-center rounded-full bg-white text-[#0b1512] ${
            hero ? "h-[52px] w-[52px]" : "h-[42px] w-[42px]"
          }`}
        >
          {/* Rests at -45° (pointing up-right) and straightens on hover. */}
          <ArrowRight className="sw-arrow__icon h-[18px] w-[18px]" />
        </span>
      </span>

      <span className={`flex flex-col items-start ${hero ? "gap-3 lg:p-2" : "gap-1.5"}`}>
        {hero && (
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FBBF24]/35 bg-[#FBBF24]/[.14] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[.1em] text-[#FDE68A] backdrop-blur-[14px]">
            <span aria-hidden="true" className="h-[7px] w-[7px] rounded-full bg-[#FBBF24]" />
            {L("Featured project", "重点项目")}
          </span>
        )}
        <h3
          className={`font-hero font-bold leading-[1.15] ${
            hero
              ? "text-[26px] tracking-[-.025em] md:text-[38px]"
              : "text-[22px] tracking-[-.01em] md:text-[21px]"
          }`}
        >
          {pick(project.title, language)}
        </h3>
        <span
          className={`text-white/75 ${hero ? "max-w-[530px] text-sm leading-[1.6] md:text-base" : "text-[13px] leading-[1.55]"}`}
        >
          {pick((hero && project.description) || project.summary, language)}
        </span>
        {hero && (
          <>
            <span className="flex flex-wrap gap-2">
              {project.scope?.map((tag) => (
                <span
                  key={tag.en}
                  className="rounded-full border border-white/[.18] bg-white/10 px-3 py-1.5 text-xs font-medium"
                >
                  {pick(tag, language)}
                </span>
              ))}
            </span>
            {/* A visual cue only: the whole card is the link. */}
            <span
              className={`mt-1 inline-flex items-center gap-2.5 rounded-full px-5 py-[13px] text-sm font-semibold ${GRADIENT}`}
            >
              {L("View project", "查看项目")}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </span>
          </>
        )}
      </span>
    </Link>
  );
}

export function SelectedWork() {
  const { L } = useText();
  const still = useReducedMotion();
  const [filter, setFilter] = useState<Filter>("all");
  // The first view rises in; later filter changes scale in.
  const [changed, setChanged] = useState(false);
  const [slide, setSlide] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const chips = useRef(new Map<Filter, HTMLButtonElement>());

  const cards = filter === "all" ? SHOWN : SHOWN.filter((p) => p.category === filter);
  const bento = filter === "all";

  useEffect(() => {
    const wanted = filterFromAddress();
    if (wanted === "all") return;
    setFilter(wanted);
    setChanged(true);
    sectionRef.current?.scrollIntoView({ block: "start" });
  }, []);

  const choose = (next: Filter) => {
    if (next === filter) return;
    setFilter(next);
    setChanged(true);
    setSlide(0); // The track is remounted, so it is back at the start.
    const url = new URL(window.location.href);
    if (next === "all") url.searchParams.delete("projects");
    else url.searchParams.set("projects", next);
    window.history.replaceState(window.history.state, "", url);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const step = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
    if (!step) return;
    event.preventDefault();
    const at = CHIPS.findIndex((c) => c.id === filter);
    const next = CHIPS[(at + step + CHIPS.length) % CHIPS.length].id;
    choose(next);
    chips.current.get(next)?.focus();
  };

  /** Distance from one carousel card to the next. */
  const cardStep = () => {
    const first = trackRef.current?.firstElementChild as HTMLElement | null;
    return first ? first.offsetWidth + 12 : 312;
  };

  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    // The last cards cannot scroll to the left edge, so the end counts as the last one.
    const atEnd = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
    setSlide(atEnd ? cards.length - 1 : Math.round(track.scrollLeft / cardStep()));
  };

  const move = (direction: -1 | 1) =>
    trackRef.current?.scrollBy({
      left: direction * cardStep(),
      behavior: still ? "auto" : "smooth",
    });

  const allLink = (className: string) => (
    <Link
      href="/projects"
      className={`h-12 items-center justify-center gap-2.5 rounded-full bg-[var(--c-text)] px-[22px] text-sm font-semibold text-[var(--c-surface)] transition hover:opacity-90 ${className}`}
    >
      {L("All projects", "全部项目")}
      <ArrowRight aria-hidden="true" className="h-4 w-4" />
    </Link>
  );

  const list = {
    hidden: {},
    show: { transition: { staggerChildren: still ? 0 : changed ? 0.04 : 0.08 } },
  };
  const item = {
    hidden: still ? {} : changed ? { opacity: 0, scale: 0.96 } : { opacity: 0, y: 16 },
    show: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: still ? 0 : changed ? 0.3 : 0.5, ease: "easeOut" as const },
    },
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-labelledby="projects-title"
      className="home-ui px-5 py-16 lg:py-[120px]"
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-6 md:gap-9">
        <motion.div
          initial={still ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-10"
        >
          <div className="flex flex-col gap-4 lg:max-w-[720px]">
            <Eyebrow>{L("Selected work", "精选项目")}</Eyebrow>
            <h2
              id="projects-title"
              className="font-hero text-[32px] font-bold leading-[1.06] tracking-[-.035em] lg:text-[52px]"
            >
              {L("Projects across", "项目遍及")}{" "}
              <span className="text-[var(--c-muted)]">
                {L("cities, stadiums and landmarks.", "城市、体育场与地标。")}
              </span>
            </h2>
          </div>
          {allLink("hidden md:inline-flex md:self-start lg:self-auto")}
        </motion.div>

        <div
          role="tablist"
          aria-label={L("Filter projects", "筛选项目")}
          onKeyDown={onKeyDown}
          className="sw-scroll -mx-5 flex gap-2 overflow-x-auto px-5 py-1 md:mx-0 md:flex-wrap md:px-0"
        >
          {CHIPS.map(({ id, en, zh, icon: Icon, count }) => {
            const on = id === filter;
            return (
              <button
                key={id}
                ref={(node) => {
                  if (node) chips.current.set(id, node);
                  else chips.current.delete(id);
                }}
                type="button"
                role="tab"
                id={`project-tab-${id}`}
                aria-selected={on}
                aria-controls="project-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => choose(id)}
                className={`inline-flex h-[42px] shrink-0 items-center gap-2 rounded-full border pl-3.5 pr-2 text-sm transition ${
                  on
                    ? "border-transparent bg-[#005a2c] font-semibold text-white"
                    : "border-[var(--c-border)] bg-[var(--c-surface)] font-medium text-[var(--c-muted)] hover:border-[var(--c-border-strong)] hover:text-[var(--c-text)]"
                }`}
              >
                <Icon aria-hidden="true" className="h-[15px] w-[15px]" />
                {L(en, zh)}
                <span
                  className={`min-w-[22px] rounded-full px-1.5 py-0.5 text-[11px] font-semibold ${
                    on ? "bg-white/20" : "bg-[var(--c-surface-2)]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div role="tabpanel" id="project-panel" aria-labelledby={`project-tab-${filter}`}>
          <motion.ul
            key={filter}
            ref={trackRef}
            onScroll={onScroll}
            aria-roledescription="carousel"
            variants={list}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className={`sw-grid sw-scroll ${bento ? "sw-grid--bento" : ""}`}
          >
            {cards.map((project, i) => {
              const hero = bento && !!project.hero;
              const others = cards.slice(0, i).filter((p) => !p.hero).length;
              const area = bento ? (hero ? "hero" : AREAS[others]) : undefined;
              return (
                <motion.li
                  key={project.slug}
                  variants={item}
                  style={area ? ({ "--area": area } as React.CSSProperties) : undefined}
                >
                  <ProjectCard project={project} hero={hero} />
                </motion.li>
              );
            })}
          </motion.ul>

          {cards.length > 1 && (
            <div className="mt-5 flex items-center justify-between gap-4 md:hidden">
              <div aria-hidden="true" className="flex items-center gap-1.5">
                {cards.map((project, i) => (
                  <span
                    key={project.slug}
                    className={`h-[7px] rounded transition-[width] duration-300 motion-reduce:transition-none ${
                      i === slide ? `w-[22px] ${GRADIENT}` : "w-[7px] bg-[var(--c-border-strong)]"
                    }`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => move(-1)}
                  disabled={slide === 0}
                  aria-label={L("Previous project", "上一个项目")}
                  className="grid h-11 w-11 place-items-center rounded-full border border-[var(--c-border-strong)] disabled:opacity-50"
                >
                  <ChevronLeft aria-hidden="true" className="h-[18px] w-[18px]" />
                </button>
                <button
                  type="button"
                  onClick={() => move(1)}
                  disabled={slide === cards.length - 1}
                  aria-label={L("Next project", "下一个项目")}
                  className="grid h-11 w-11 place-items-center rounded-full bg-[var(--c-text)] text-[var(--c-surface)] disabled:opacity-50"
                >
                  <ChevronRight aria-hidden="true" className="h-[18px] w-[18px]" />
                </button>
              </div>
            </div>
          )}
        </div>

        {allLink("flex md:hidden")}

        <div className="flex flex-col gap-4 rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] p-[18px] md:flex-row md:items-center md:justify-between md:rounded-full md:pl-6">
          <p className="flex items-center gap-3 text-[15px] font-medium text-[var(--c-muted)]">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--c-surface-2)] text-[var(--c-accent)]">
              <MapPin aria-hidden="true" className="h-[18px] w-[18px]" />
            </span>
            {L(
              "Have a project in mind? We design, supply and install across East Africa.",
              "有项目想法？我们在东非提供设计、供货与安装。",
            )}
          </p>
          <Link
            href="/contact?topic=project"
            className={`inline-flex h-[43px] shrink-0 items-center justify-center gap-2.5 rounded-full px-5 text-sm font-semibold transition hover:brightness-125 ${GRADIENT}`}
          >
            {L("Start your project", "开始您的项目")}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
