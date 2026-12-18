"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { track } from "@/lib/analytics";
import { cmsClient, type HeroSlideCMS } from "@/lib/cms-db";
import { DEFAULT_HERO_IMAGES, HERO_SERVICES, resolveHeroSrc, WHATSAPP_URL } from "@/lib/hero";
import { useI18n } from "@/lib/i18n/i18n";
import { useMenuOpen } from "@/lib/ui-state";
import { HeroSantaHat } from "./HeroSantaHat";
import { HeroSnow } from "./HeroSnow";
import { WhatsAppIcon } from "./WhatsAppButton";
import { SiteImage } from "@/components/site/SiteImage";

const IMAGE_MS = 5000;

type Position = { slide: number; image: number };
type HeroImage = { src: string; caption: string; short: string };

/** Full-screen home hero: 4 service slides, each with its own photos. */
export function Hero() {
  const { t } = useI18n();
  const reduced = useReducedMotion();
  const menuOpen = useMenuOpen();
  const [records, setRecords] = useState<HeroSlideCMS[]>([]);
  const [position, setPosition] = useState<Position>({ slide: 0, image: 0 });
  const [userPaused, setUserPaused] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const load = () => {
      cmsClient.getHeroSlides().then(setRecords);
    };
    load();
    setMounted(true);
    window.addEventListener("mashariki_cms_change", load);
    return () => window.removeEventListener("mashariki_cms_change", load);
  }, []);

  // CMS images where a service has some, otherwise the bundled defaults.
  const slides = HERO_SERVICES.map((service, slideIndex) => {
    const defaults = DEFAULT_HERO_IMAGES.filter((image) => image.service === service.id);
    const saved = records.filter((record) => record.service === service.id && record.active);
    const images: HeroImage[] = (saved.length > 0 ? saved : defaults).map((record) => {
      const index = defaults.findIndex((image) => image.src === record.src);
      const key = `hero.slides.${slideIndex}.images.${index}`;
      // Untouched default captions are translated; edited ones are shown as written.
      const caption =
        index >= 0 && record.title === defaults[index].title ? t(`${key}.caption`) : record.title;
      const short =
        index >= 0 && record.short === defaults[index].short
          ? t(`${key}.short`)
          : record.short || caption;
      return { src: resolveHeroSrc(record.src), caption, short };
    });
    const text = (field: string) => t(`hero.slides.${slideIndex}.${field}`);
    return { id: service.id, images, text };
  });

  const slideIndex = Math.min(position.slide, slides.length - 1);
  const slide = slides[slideIndex];
  const imageIndex = Math.min(position.image, slide.images.length - 1);
  const nextSlideIndex = (slideIndex + 1) % slides.length;

  const sectionRef = useRef<HTMLElement>(null);
  const elapsed = useRef(0);
  const counts = useRef<number[]>([]);
  counts.current = slides.map((item) => item.images.length);
  const current = useRef({ image: imageIndex, count: slide.images.length });
  current.current = { image: imageIndex, count: slide.images.length };

  // The progress bars read this variable, so filling them needs no re-render.
  const paintProgress = useCallback(() => {
    const { image, count } = current.current;
    const progress = (image + elapsed.current / IMAGE_MS) / count;
    sectionRef.current?.style.setProperty("--hero-progress", String(progress));
  }, []);

  const goTo = (nextSlide: number, image = 0) => {
    elapsed.current = 0;
    setPosition({ slide: (nextSlide + slides.length) % slides.length, image });
    paintProgress();
  };

  useEffect(() => {
    paintProgress();
  }, [paintProgress, position, slide.images.length]);

  const running = !userPaused && !menuOpen && !reduced;

  useEffect(() => {
    if (!running) return;
    let last = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      // Capped so time spent in a hidden tab does not skip images.
      elapsed.current += Math.min(now - last, 100);
      last = now;
      if (elapsed.current >= IMAGE_MS) {
        elapsed.current = 0;
        setPosition(({ slide: s, image: i }) =>
          i + 1 < counts.current[s]
            ? { slide: s, image: i + 1 }
            : { slide: (s + 1) % counts.current.length, image: 0 },
        );
      } else {
        paintProgress();
      }
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [running, paintProgress]);

  // Download only what has been shown, plus the image that comes next.
  const loaded = useRef(new Set<string>());
  loaded.current.add(slide.images[imageIndex].src);
  if (mounted) {
    loaded.current.add((slide.images[imageIndex + 1] ?? slides[nextSlideIndex].images[0]).src);
  }

  const touch = useRef<{ x: number; y: number } | null>(null);
  const tabName = slide.text("tab.name");

  const thumbnails = (size: string) =>
    slide.images.map((image, i) => (
      <button
        key={image.src}
        type="button"
        onClick={() => goTo(slideIndex, i)}
        aria-label={t("hero.showImage")
          .replace("{current}", String(i + 1))
          .replace("{total}", String(slide.images.length))
          .replace("{caption}", image.caption)}
        aria-current={i === imageIndex}
        className={`shrink-0 overflow-hidden transition ${size} ${
          i === imageIndex
            ? "border-2 border-hero-fg"
            : "border border-hero-fg/[0.18] opacity-55 hover:opacity-90"
        }`}
      >
        <SiteImage sizes="96px" src={image.src} alt="" className="h-full w-full object-cover" />
      </button>
    ));

  return (
    <section
      ref={sectionRef}
      aria-label={t("hero.label")}
      className="hero-ui relative isolate -mt-16 h-[100svh] min-h-[640px] overflow-hidden bg-hero-bg text-hero-fg lg:min-h-[560px]"
      onTouchStart={(e) => {
        touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }}
      onTouchEnd={(e) => {
        if (!touch.current) return;
        const dx = e.changedTouches[0].clientX - touch.current.x;
        const dy = e.changedTouches[0].clientY - touch.current.y;
        touch.current = null;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) goTo(slideIndex + (dx < 0 ? 1 : -1));
      }}
    >
      {slides.flatMap((item, s) =>
        item.images.map((image, i) => {
          const active = s === slideIndex && i === imageIndex;
          return (
            <div
              key={`${item.id}-${image.src}`}
              className={`absolute inset-0 transition-[opacity,scale] duration-1000 ease-out motion-reduce:scale-100 motion-reduce:transition-none ${
                active ? "scale-100 opacity-100" : "scale-105 opacity-0"
              }`}
            >
              {loaded.current.has(image.src) && (
                <SiteImage
                  src={image.src}
                  alt={active ? `${image.caption} — ${tabName}` : ""}
                  aria-hidden={!active}
                  fetchPriority={s === 0 && i === 0 ? "high" : "low"}
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              )}
            </div>
          );
        }),
      )}

      <div aria-hidden="true" className="hero-veil absolute inset-0" />
      <HeroSnow paused={userPaused || menuOpen} />
      <HeroSantaHat paused={userPaused || menuOpen} />

      {/* Mobile: one progress segment per slide */}
      <div aria-hidden="true" className="absolute inset-x-5 top-[108px] flex gap-1.5 lg:hidden">
        {slides.map((item, i) => (
          <ProgressTrack
            key={item.id}
            state={i - slideIndex}
            upcoming="bg-hero-fg/25"
            className="flex-1"
          />
        ))}
      </div>

      <div className="relative mx-auto h-full w-[calc(100%-40px)] lg:w-[min(1200px,100%-48px)]">
        <div className="absolute inset-x-0 bottom-7 flex flex-col gap-3.5 lg:bottom-[clamp(112px,calc(100svh-708px),192px)] lg:gap-[clamp(12px,2.45svh,22px)]">
          <div className="relative flex gap-1.5 lg:hidden">
            {thumbnails("h-[38px] w-14 rounded-[8px]")}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("whatsapp_click", "hero")}
              aria-label={t("hero.whatsapp")}
              className="absolute right-0 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_8px_20px_rgba(0,0,0,.4)]"
            >
              <WhatsAppIcon size={24} />
            </a>
          </div>

          <motion.div
            key={slide.id}
            initial={mounted ? { opacity: 0, y: 12 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex flex-col items-start gap-3.5 lg:gap-[clamp(12px,2.45svh,22px)]"
          >
            <p className="rounded-[6px] bg-[#005a2c] px-2.5 py-[5px] text-[10px] font-semibold uppercase leading-3 tracking-[0.16em] text-white/95 lg:text-[11px] lg:leading-[13px] lg:tracking-[0.18em]">
              <Responsive mobile={slide.text("eyebrowMobile")} desktop={slide.text("eyebrow")} />
            </p>
            <h1 className="max-w-[700px] whitespace-pre-line font-hero text-[32px] font-bold leading-[1.1] tracking-[-0.02em] lg:text-[clamp(40px,8.4svh,68px)] lg:leading-[1.06] lg:tracking-[-0.025em]">
              {slide.text("title")}
            </h1>
            <p className="max-w-[500px] text-[15px] leading-normal text-hero-fg/80 lg:text-[clamp(15px,2.2svh,18px)] lg:leading-[1.6] lg:text-hero-fg/[0.76]">
              <Responsive mobile={slide.text("subtitleMobile")} desktop={slide.text("subtitle")} />
            </p>
            <div className="flex w-full max-w-md flex-col gap-2.5 lg:w-auto lg:max-w-none lg:flex-row lg:gap-3.5">
              <CtaTarget
                href={slide.text("ctaPrimary.href")}
                className="flex items-center justify-between gap-3 rounded-full border border-white/[0.22] bg-[linear-gradient(90deg,#005a2c,#003a19)] text-white py-[9px] pl-7 pr-3 text-base font-semibold leading-5 shadow-[0_10px_30px_rgba(0,90,44,.55)] transition hover:brightness-110 active:scale-[.97] lg:py-[clamp(8px,1.35svh,12px)]"
              >
                {slide.text("ctaPrimary.label")}
                <span className="grid h-7 w-7 place-items-center rounded-full bg-white text-[#005a2c]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </CtaTarget>
              <CtaTarget
                href={slide.text("ctaSecondary.href")}
                className="flex items-center justify-center rounded-full border border-hero-fg/[0.28] bg-hero-fg/[0.08] px-7 py-[11px] text-base font-semibold leading-5 backdrop-blur-lg transition hover:bg-hero-fg/[0.16] active:scale-[.97] lg:py-[clamp(11px,1.8svh,16px)]"
              >
                {slide.text("ctaSecondary.label")}
              </CtaTarget>
            </div>
            <div className="flex items-center gap-2.5 lg:gap-3.5 lg:pt-[clamp(0px,1.1svh,10px)]">
              <span
                aria-hidden="true"
                className="h-4 w-0.5 bg-[#005a2c] shadow-[0_0_0_0.5px_rgba(255,255,255,.3)] lg:h-[34px]"
              />
              <p className="text-xs font-semibold text-hero-fg/90 lg:hidden">
                {slide.text("proof.mobile")}
              </p>
              <div className="hidden lg:block">
                <p className="font-hero text-[15px] font-bold leading-[18px]">
                  {slide.text("proof.title")}
                </p>
                <p className="text-xs leading-4 text-hero-fg/65">{slide.text("proof.detail")}</p>
              </div>
            </div>
          </motion.div>

          <button
            type="button"
            onClick={() => goTo(nextSlideIndex)}
            className="flex items-center gap-2 self-start text-xs font-medium leading-4 text-hero-fg/50 lg:hidden"
          >
            {t("hero.next")}: {slides[nextSlideIndex].text("tab.name")}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Desktop: caption, thumbnails and pause */}
        <div className="absolute bottom-[clamp(106px,calc(100svh-744px),156px)] right-0 hidden items-center gap-2.5 lg:flex">
          <div className="mr-2">
            <p className="text-[13px] font-semibold">{slide.images[imageIndex].caption}</p>
            <p className="text-[11px] tracking-[0.08em] text-hero-fg/55">
              {pad(imageIndex + 1)} / {pad(slide.images.length)}
            </p>
          </div>
          {thumbnails("h-[68px] w-[104px] rounded-[10px]")}
          <button
            type="button"
            onClick={() => setUserPaused((value) => !value)}
            aria-label={userPaused ? t("hero.play") : t("hero.pause")}
            className="grid h-9 w-9 place-items-center rounded-full border border-hero-fg/[0.22] bg-hero-fg/10 transition hover:bg-hero-fg/20"
          >
            {userPaused ? (
              <Play className="h-3.5 w-3.5" />
            ) : (
              <Pause className="h-3.5 w-3.5" fill="currentColor" strokeWidth={0} />
            )}
          </button>
        </div>

        {/* Desktop: chapter tabs */}
        <div
          role="tablist"
          aria-label={t("hero.label")}
          className="absolute inset-x-0 bottom-[clamp(20px,calc(100svh-844px),56px)] hidden grid-cols-4 gap-6 lg:grid"
        >
          {slides.map((item, i) => {
            const active = i === slideIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => goTo(i)}
                className="min-w-0 text-left"
              >
                <ProgressTrack state={i - slideIndex} upcoming="bg-hero-fg/20" />
                <span className="mt-2.5 flex items-center gap-2.5 leading-5">
                  <span
                    className={`text-[13px] font-semibold ${active ? "text-hero-fg/95" : "text-hero-fg/45"}`}
                  >
                    {pad(i + 1)}
                  </span>
                  <span
                    className={`font-hero text-base font-bold ${active ? "" : "text-hero-fg/55"}`}
                  >
                    {item.text("tab.name")}
                  </span>
                  {active && <ArrowUpRight className="h-3.5 w-3.5" />}
                </span>
                <span
                  className={`mt-2.5 block truncate text-xs ${active ? "text-hero-fg/75" : "text-hero-fg/40"}`}
                >
                  {item.text("tab.detail")}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const pad = (value: number) => String(value).padStart(2, "0");

/** `state` is this slide's position relative to the current one. */
function ProgressTrack({
  state,
  upcoming,
  className = "",
}: {
  state: number;
  upcoming: string;
  className?: string;
}) {
  return (
    <span
      className={`block h-[3px] rounded-[2px] ${state < 0 ? "bg-hero-fg/55" : upcoming} ${className}`}
    >
      {state === 0 && (
        <span
          className="block h-full rounded-[2px] border-r border-hero-fg/60 bg-[#005a2c]"
          style={{ width: "calc(var(--hero-progress, 0) * 100%)" }}
        />
      )}
    </span>
  );
}

function Responsive({ mobile, desktop }: { mobile: string; desktop: string }) {
  return (
    <>
      <span className="lg:hidden">{mobile}</span>
      <span className="hidden lg:inline">{desktop}</span>
    </>
  );
}

function CtaTarget({
  href,
  className,
  children,
}: {
  href: string;
  className: string;
  children: ReactNode;
}) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => href.includes("wa.me") && track("whatsapp_click", "hero")}
      className={className}
    >
      {children}
    </a>
  );
}
