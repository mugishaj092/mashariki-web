"use client";

import { useRef, type RefObject } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatedBeam } from "@/components/ui/animated-beam";
import { BRAND_LOGOS } from "@/lib/brand-pages";
import { useI18n } from "@/lib/i18n/i18n";
import { SiteImage } from "@/components/site/SiteImage";

const RED = "#d62828";
const ORANGE = "#f39c12";

// Routes, logos and colours; the words live in the translation files under home.built.
const COMPANIES = [
  { name: "Thinda", logo: BRAND_LOGOS.thinda, color: RED, href: "/projects" },
  { name: "Thinko", logo: BRAND_LOGOS.thinko, color: ORANGE, href: "/solutions" },
] as const;

const CARD = "rounded-[16px] border border-[var(--built-border)] bg-[var(--built-surface)]";
const LINK =
  "inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[var(--built-accent)] hover:underline";

function CompanyCard({
  index,
  cardRef,
}: {
  index: 0 | 1;
  cardRef: RefObject<HTMLDivElement | null>;
}) {
  const { t } = useI18n();
  const company = COMPANIES[index];
  const text = (field: string) => t(`home.built.companies.${index}.${field}`);

  return (
    <div ref={cardRef} className={`${CARD} flex flex-col gap-4 p-[22px] min-[900px]:p-7`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3>
          {/* The logos are dark artwork, so they get a white plate in dark mode. */}
          <span className="inline-flex rounded-md dark:bg-white dark:px-2 dark:py-1">
            <SiteImage
              sizes="120px"
              src={company.logo}
              alt={company.name}
              className="h-[26px] w-auto xl:h-8"
            />
          </span>
        </h3>
        <p className="flex items-center gap-2 text-[13px] font-medium text-[var(--built-muted)]">
          <span
            aria-hidden="true"
            className="h-[7px] w-[7px] rounded-full"
            style={{ backgroundColor: company.color }}
          />
          {text("area")}
        </p>
      </div>
      <p className="flex-1 text-[15px] leading-[1.65] text-[var(--built-muted)]">{text("text")}</p>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--built-border)] pt-4">
        <p className="text-[13px] text-[var(--built-subtle)]">{text("tags")}</p>
        <Link href={company.href} className={LINK}>
          {text("link")} <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}

/** Thinda and Thinko, joined by connector lines into the Mashariki Life card. */
function Merge() {
  const { t } = useI18n();
  const containerRef = useRef<HTMLDivElement>(null);
  const thindaRef = useRef<HTMLDivElement>(null);
  const thinkoRef = useRef<HTMLDivElement>(null);
  const junctionRef = useRef<HTMLSpanElement>(null);
  const endRef = useRef<HTMLSpanElement>(null);
  const topRef = useRef<HTMLSpanElement>(null);
  const bottomRef = useRef<HTMLSpanElement>(null);

  const dot = "absolute z-10 rounded-full";
  const branchLine = "stroke-[var(--built-subtle)]";
  const trunkLine = "stroke-[var(--built-accent)]";

  return (
    <div
      ref={containerRef}
      className="relative grid grid-cols-1 min-[900px]:grid-cols-[minmax(0,11fr)_96px_minmax(0,13fr)] min-[1280px]:grid-cols-[440px_120px_minmax(0,1fr)]"
    >
      <div className="grid gap-3 min-[900px]:auto-rows-fr min-[900px]:gap-5">
        <CompanyCard index={0} cardRef={thindaRef} />
        <CompanyCard index={1} cardRef={thinkoRef} />
      </div>

      {/* Desktop connector: the junction and end points the beams attach to. */}
      <div className="relative hidden min-[900px]:block" aria-hidden="true">
        <span ref={junctionRef} className="absolute left-1/2 top-1/2 min-[1280px]:left-[55%]" />
        <span ref={endRef} className="absolute right-0 top-1/2" />
        <span className="absolute bottom-1/2 left-[calc(50%+2px)] mb-1.5 text-xs min-[1280px]:left-[calc(55%+2px)] text-[var(--built-subtle)]">
          {t("home.built.merged")}
        </span>
        <span
          className={`${dot} right-0 top-1/2 h-2 w-2 -translate-y-1/2 translate-x-1/2 bg-[var(--built-accent)]`}
        />
      </div>

      {/* Phone connector: one short vertical line. */}
      <div className="relative h-14 min-[900px]:hidden" aria-hidden="true">
        <span ref={topRef} className="absolute left-1/2 top-0" />
        <span ref={bottomRef} className="absolute bottom-0 left-1/2" />
        <span className="absolute left-[calc(50%+11px)] top-1/2 -translate-y-1/2 text-xs text-[var(--built-subtle)]">
          {t("home.built.merged")}
        </span>
        <span
          className={`${dot} bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 translate-y-1/2 bg-[var(--built-accent)]`}
        />
      </div>

      <div className={`${CARD} flex flex-col p-2.5 min-[900px]:p-3`}>
        <SiteImage
          sizes="(min-width: 900px) 400px, 100vw"
          src="/images/hq-building.jpg"
          alt={t("home.built.group.photoAlt")}
          loading="lazy"
          decoding="async"
          className="h-[190px] w-full rounded-[10px] object-cover object-[42%_40%] min-[900px]:h-[250px]"
        />
        <div className="flex flex-1 flex-col gap-3.5 px-3 pb-2.5 pt-5 min-[900px]:px-4 min-[900px]:pt-[22px]">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white p-0.5 min-[900px]:h-10 min-[900px]:w-10">
                <SiteImage
                  sizes="48px"
                  src={BRAND_LOGOS.mashariki}
                  alt=""
                  className="h-full w-full object-contain"
                />
              </span>
              <h3 className="font-hero text-xl font-bold tracking-[-0.02em] min-[900px]:text-2xl">
                {t("home.built.group.name")}
              </h3>
            </div>
            <p className="text-[13px] font-medium text-[var(--built-subtle)]">
              {t("home.built.group.label")}
            </p>
          </div>
          <p className="text-[15px] leading-[1.65] text-[var(--built-muted)]">
            {t("home.built.group.text")}
          </p>
          <div className="mt-auto flex flex-col items-start gap-2 border-t border-[var(--built-border)] pt-4 min-[900px]:flex-row min-[900px]:flex-wrap min-[900px]:items-center min-[900px]:justify-between">
            <p className="text-[13px] text-[var(--built-subtle)]">
              {t("home.built.group.services")}
            </p>
            <Link href="/about" className={LINK}>
              {t("home.built.group.link")} <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Wide layout: Thinda and Thinko run into the junction, then one green line. */}
      <div className="hidden min-[900px]:contents">
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={thindaRef}
          toRef={junctionRef}
          color={RED}
          startDot={RED}
          lineClassName={branchLine}
          drawDelay={0}
          beamEnd={0.45}
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={thinkoRef}
          toRef={junctionRef}
          color={ORANGE}
          startDot={ORANGE}
          lineClassName={branchLine}
          drawDelay={0.25}
          beamEnd={0.45}
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={junctionRef}
          toRef={endRef}
          color="var(--built-beam)"
          lineClassName={trunkLine}
          lineWidth={1.5}
          drawDelay={0.8}
          beamStart={0.45}
          beamEnd={0.7}
        />
      </div>

      <div className="min-[900px]:hidden">
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={topRef}
          toRef={bottomRef}
          color="var(--built-beam)"
          lineClassName={trunkLine}
          lineWidth={1.5}
          beamEnd={0.5}
          cycle={2.4}
        />
      </div>
    </div>
  );
}

export function HowWeAreBuilt() {
  const { t } = useI18n();

  return (
    <section
      aria-labelledby="built-title"
      className="built-ui bg-[var(--built-bg)] px-5 pb-10 pt-20 text-[var(--built-text)] min-[900px]:px-10 min-[900px]:pb-14 min-[900px]:pt-28"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="flex items-center gap-3.5 text-xs min-[900px]:text-[13px]">
          <p className="font-medium text-[var(--built-muted)]">{t("home.built.label")}</p>
          <span aria-hidden="true" className="h-px flex-1 bg-[var(--built-border)]" />
        </div>

        <div className="mt-6 flex flex-col gap-4 min-[900px]:mt-12 min-[900px]:flex-row min-[900px]:items-end min-[900px]:justify-between min-[900px]:gap-12">
          <h2
            id="built-title"
            className="max-w-[680px] font-hero text-[32px] font-bold leading-[1.12] tracking-[-0.025em] min-[900px]:text-[42px] min-[900px]:leading-[1.08] xl:text-[52px]"
          >
            {t("home.built.title")}
          </h2>
          <p className="max-w-[400px] text-[15px] leading-[1.65] text-[var(--built-muted)] min-[900px]:text-base">
            {t("home.built.intro")}
          </p>
        </div>

        <div className="mt-10 min-[900px]:mt-20">
          <Merge />
        </div>

        <div className="mt-16 flex flex-col gap-16 lg:mt-[120px] lg:flex-row lg:gap-20">
          <div className="lg:w-80 lg:shrink-0">
            <p className="text-[13px] font-medium text-[var(--built-subtle)]">
              {t("home.built.numbersLabel")}
            </p>
            <dl className="mt-4 border-b border-[var(--built-border-strong)]">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="flex items-center gap-5 border-t border-[var(--built-border-strong)] py-4 min-[900px]:py-5"
                >
                  <dt className="w-[34px] shrink-0 font-hero text-[32px] font-bold tracking-[-0.02em] min-[900px]:w-11 min-[900px]:text-[40px]">
                    {t(`home.built.numbers.${i}.value`)}
                  </dt>
                  <dd className="text-sm text-[var(--built-muted)]">
                    {t(`home.built.numbers.${i}.label`)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-hero text-2xl font-bold tracking-[-0.015em] min-[900px]:text-[28px]">
                {t("home.built.process.title")}
              </h3>
              <p className="text-sm text-[var(--built-muted)]">
                {t("home.built.process.subtitle")}
              </p>
            </div>
            <ol className="mt-5 grid gap-2.5 min-[900px]:mt-3 min-[900px]:grid-cols-2 min-[900px]:gap-4">
              {[0, 1, 2, 3].map((i) => (
                <li
                  key={i}
                  className={`${CARD} grid grid-cols-[auto_1fr] content-start items-baseline gap-x-3 gap-y-1.5 p-5 min-[900px]:grid-cols-1 min-[900px]:gap-y-2.5 min-[900px]:p-6`}
                >
                  <span className="font-hero text-sm font-bold text-[var(--built-accent)]">
                    {t(`home.built.process.steps.${i}.n`)}
                  </span>
                  <h4 className="font-sans text-[17px] font-semibold tracking-normal">
                    {t(`home.built.process.steps.${i}.title`)}
                  </h4>
                  <p className="col-span-2 text-sm leading-[1.6] text-[var(--built-muted)] min-[900px]:col-span-1">
                    {t(`home.built.process.steps.${i}.text`)}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
