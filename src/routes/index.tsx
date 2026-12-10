import { useEffect, useState, useRef } from "react";
import { createPortal } from "react-dom";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BatteryCharging,
  Bath,
  Car,
  ChevronLeft,
  ChevronRight,
  DraftingCompass,
  Lamp,
  Lightbulb,
  MapPin,
  MonitorPlay,
  Pause,
  Play,
  RadioTower,
  Sun,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";
import { IMG, GALLERY } from "@/lib/images";
import { DIVISIONS, PARTNERS } from "@/lib/content";
import { getDivisions, getPartners } from "@/lib/api";
import { cmsClient } from "@/lib/cms-db";
import { FadeUp } from "@/components/site/Motion";
import { Section, SectionHeader } from "@/components/site/Section";
import { Counter } from "@/components/site/Counter";
import { CtaLink } from "@/components/site/Button";
import { Gallery } from "@/components/site/Gallery";
import { ScrollVideo } from "@/components/site/ScrollVideo";
import { BrandUnion } from "@/components/site/Brand";
import { Reveal } from "@/components/site/motion/Reveal";
import { pick } from "@/lib/brand-pages";
import { SECTORS, SHOWROOM } from "@/lib/home-content";
import { useI18n } from "@/lib/i18n/i18n";
import { jsonLd, ORGANIZATION_LD, seo, WEBSITE_LD } from "@/lib/seo";

// Division names (as they come back from content.ts / the API) mapped to the
// camelCase keys used under the "divisions" branch of the translation files.
const DIVISION_KEY_MAP: Record<string, string> = {
  "Green Energy": "greenEnergy",
  "Landscape Lighting": "landscapeLighting",
  "Quality Home": "qualityHome",
  "Smart Cities": "smartCities",
  Engineering: "engineering",
  "Display Screens": "displayScreens",
  Construction: "construction",
  "Energy Storage": "energyStorage",
  "New Energy Vehicles": "newEnergyVehicles",
  "Building Materials": "buildingMaterials",
};

export const Route = createFileRoute("/")({
  head: () => ({
    ...seo({
      title: "Mashariki Life (Thinda & Thinko) — Solar, Lighting & Home Products in Rwanda",
      description:
        "Mashariki Life, formed by Thinda and Thinko, is a one-stop for green energy and better home in Kigali, Rwanda: solar panels, energy storage, lamps, LED screens, doors, bathroom vanities and new energy vehicles.",
      path: "/",
    }),
    scripts: [jsonLd(ORGANIZATION_LD), jsonLd(WEBSITE_LD)],
  }),
  component: Index,
});

// Map each division name (as it appears in DIVISIONS from "@/lib/content")
// to one or more image sources in the /public folder.
// Keys must match d.name exactly — using reliable, existing image assets and SVGs.
const DIVISION_IMAGES: Record<string, string[]> = {
  "Green Energy": ["/images/green-energy-solar.jpg", "/images/energy-storage-bess.jpg"],
  "Landscape Lighting": [
    "/images/pendant_lamps_pe.jpg",
    "/images/landscape-lighting-plaza.jpg",
    "/images/table_floor_lamps.jpg",
  ],
  "Quality Home": [
    "/images/luxury_vanity_suite.jpg",
    "/images/vanity_cabinet_grey.jpg",
    "/images/table_floor_lamps.jpg",
    "/images/laundry_cabinet_isio.jpg",
  ],
  "Smart Cities": ["/images/smart-city-network.jpg", "/images/landscape-lighting-plaza.jpg"],
  Engineering: ["/images/engineering_network.jpg", "/images/engineering-epc.jpg"],
  "Display Screens": ["/images/display-screens-led.jpg", "/images/stage_concert_groove.jpg"],
  Construction: ["/images/engineering-epc.jpg", "/images/engineering_network.jpg"],
  "Energy Storage": ["/images/energy-storage-bess.jpg", "/images/green-energy-solar.jpg"],
  "New Energy Vehicles": ["/images/new-energy-vehicles.jpg", "/images/green-energy-solar.jpg"],
  "Building Materials": [
    "/images/vanity_cabinet_grey.jpg",
    "/images/luxury_vanity_suite.jpg",
    "/images/laundry_cabinet_isio.jpg",
  ],
};

const DIVISION_ICONS: Record<string, LucideIcon> = {
  "Green Energy": Sun,
  "Landscape Lighting": Lightbulb,
  "Quality Home": Lamp,
  "Smart Cities": RadioTower,
  Engineering: DraftingCompass,
  "Display Screens": MonitorPlay,
  Construction: Wrench,
  "Energy Storage": BatteryCharging,
  "New Energy Vehicles": Car,
  "Building Materials": Bath,
};

function DivisionIcon({ name }: { name: string }) {
  const Icon = DIVISION_ICONS[name] ?? Lightbulb;
  return <Icon className="h-4 w-4 sm:h-5 sm:w-5" />;
}

type LightboxData = {
  images: string[];
  activeIndex: number;
  title: string;
  shortDesc: string;
  detail: string;
  categoryLabel?: string;
  actionLink?: { to: string; label: string };
  secondaryActionLink?: { to: string; label: string };
  capabilities?: string[];
  specs?: { label: string; value: string }[];
  showroomCta?: string;
};

const HERO_SLIDES = [
  { src: IMG.hqBuilding, alt: "Mashariki Life Headquarters and Infrastructure" },
  { src: IMG.cityLedAerial, alt: "Architectural LED Media Facade" },
  { src: IMG.cityNightAerial, alt: "Illuminated Smart City Night Master Plan" },
  { src: IMG.batteryStorage, alt: "Utility Scale Battery Energy Storage" },
  { src: IMG.solarParkingCanopy, alt: "Solar Parking Canopy and EV Charging" },
  { src: IMG.concertStage, alt: "Concert Stage and Professional Rigging" },
  { src: IMG.stadiumAerial, alt: "Sports Stadium High-Mast Illumination" },
  { src: IMG.urbanNightWaterfront, alt: "Urban Waterfront Night Illumination" },
  { src: IMG.landscapePlaza, alt: "Contemporary Plaza Landscape Lighting" },
  { src: "/images/vanity_cabinet_grey.jpg", alt: "Quality Home Sintered Stone Vanities" },
  { src: "/images/pendant_lamps_pe.jpg", alt: "Designer Architectural Pendant Luminaires" },
  { src: "/images/table_floor_lamps.jpg", alt: "Contemporary Living Room & Floor Lamps" },
];

function DivisionLightbox({
  data,
  onClose,
  onNavigate,
  labels,
}: {
  data: LightboxData;
  onClose: () => void;
  onNavigate: (index: number) => void;
  labels: {
    division: string;
    imageOf: (current: number, total: number) => string;
    closeFullscreen: string;
    scrollHint: string;
    previousImage: string;
    nextImage: string;
    thumbnails: string;
  };
}) {
  const { images, activeIndex, title, shortDesc, detail, categoryLabel, actionLink } = data;
  const scrollRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeftStart = useRef(0);

  // Lock body scroll while lightbox is open
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        onNavigate((activeIndex - 1 + images.length) % images.length);
      } else if (e.key === "ArrowRight") {
        onNavigate((activeIndex + 1) % images.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, images.length, onClose, onNavigate]);

  // Synchronize scroll position when activeIndex changes
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const targetLeft = activeIndex * el.clientWidth;
    if (Math.abs(el.scrollLeft - targetLeft) > 10) {
      el.scrollTo({ left: targetLeft, behavior: "smooth" });
    }
  }, [activeIndex]);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el || el.clientWidth === 0) return;
    const newIndex = Math.round(el.scrollLeft / el.clientWidth);
    if (newIndex >= 0 && newIndex < images.length && newIndex !== activeIndex) {
      onNavigate(newIndex);
    }
  };

  const onMouseDown = (e: React.MouseEvent) => {
    const el = scrollRef.current;
    if (!el) return;
    isDragging.current = true;
    startX.current = e.pageX - el.offsetLeft;
    scrollLeftStart.current = el.scrollLeft;
  };

  const onMouseLeave = () => {
    isDragging.current = false;
  };

  const onMouseUp = () => {
    isDragging.current = false;
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    e.preventDefault();
    const el = scrollRef.current;
    if (!el) return;
    const x = e.pageX - el.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    el.scrollLeft = scrollLeftStart.current - walk;
  };

  const content = (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 sm:p-6 md:p-8 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} — ${labels.closeFullscreen}`}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label={labels.closeFullscreen}
        className="fixed sm:absolute right-3 top-3 sm:right-6 sm:top-6 z-50 grid h-10 w-10 sm:h-11 sm:w-11 place-items-center rounded-full border border-white/20 bg-black/80 text-white shadow-xl transition hover:bg-white/20 hover:scale-105 active:scale-95 cursor-pointer"
      >
        <X className="h-5 w-5" />
      </button>

      <div
        className="relative flex w-full max-w-6xl max-h-[90vh] flex-col overflow-y-auto overflow-x-hidden rounded-2xl sm:rounded-3xl border border-white/10 bg-zinc-950 shadow-2xl md:max-h-[90vh] md:flex-row md:overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image side - Horizontal scroll container */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          onMouseDown={onMouseDown}
          onMouseLeave={onMouseLeave}
          onMouseUp={onMouseUp}
          onMouseMove={onMouseMove}
          className="relative flex w-full overflow-x-auto overflow-y-hidden snap-x snap-mandatory scroll-smooth bg-black md:w-3/5 no-scrollbar select-none cursor-grab active:cursor-grabbing"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          tabIndex={0}
          role="region"
          aria-label={labels.thumbnails}
        >
          {images.map((src, i) => (
            <img
              key={`${src}-${i}`}
              src={src}
              alt={`${title} — ${categoryLabel || labels.division} (${i + 1}/${images.length})`}
              loading="eager"
              draggable={false}
              className="h-60 w-full min-w-full shrink-0 snap-center object-contain bg-black p-2 sm:h-80 sm:p-5 md:h-full md:max-h-[85vh] transition-transform duration-300"
            />
          ))}
        </div>

        {/* Floating overlays & navigation controls on image side */}
        {images.length > 1 && (
          <>
            {/* Scroll instruction badge */}
            <div className="pointer-events-none absolute left-4 top-4 z-20 hidden items-center gap-2 rounded-full border border-white/20 bg-black/70 px-3.5 py-1 text-[11px] font-medium tracking-wide text-white/95 backdrop-blur-md sm:flex">
              <span className="h-2 w-2 rounded-full bg-emerald animate-pulse" />
              <span>{labels.scrollHint}</span>
            </div>

            {/* Prev button */}
            <button
              type="button"
              onClick={() => onNavigate((activeIndex - 1 + images.length) % images.length)}
              aria-label={labels.previousImage}
              className="absolute left-3 top-1/4 z-20 -translate-y-1/2 grid h-9 w-9 sm:h-10 sm:w-10 place-items-center rounded-full border border-white/20 bg-black/75 text-white shadow-xl backdrop-blur transition hover:bg-white/20 hover:scale-105 active:scale-95 sm:left-4 md:top-1/2"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Next button */}
            <button
              type="button"
              onClick={() => onNavigate((activeIndex + 1) % images.length)}
              aria-label={labels.nextImage}
              className="absolute right-3 top-1/4 z-20 -translate-y-1/2 grid h-9 w-9 sm:h-10 sm:w-10 place-items-center rounded-full border border-white/20 bg-black/75 text-white shadow-xl backdrop-blur transition hover:bg-white/20 hover:scale-105 active:scale-95 sm:right-auto sm:left-[calc(60%-3.5rem)] md:top-1/2"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            {/* Bottom dot indicators & counter */}
            <div className="absolute inset-x-0 bottom-4 z-20 flex items-center justify-center gap-2 md:right-[40%]">
              <div className="flex items-center gap-2 rounded-full border border-white/20 bg-black/80 px-3.5 py-1.5 backdrop-blur-md">
                {images.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => onNavigate(i)}
                    aria-label={labels.imageOf(i + 1, images.length)}
                    className={`transition-all duration-300 ${
                      i === activeIndex
                        ? "h-2 w-7 rounded-full bg-emerald shadow-[0_0_10px_rgba(16,185,129,0.9)]"
                        : "h-2 w-2 rounded-full bg-white/40 hover:bg-white/80"
                    }`}
                  />
                ))}
                <span className="ml-2 border-l border-white/25 pl-2 text-[11px] font-medium text-white/90">
                  {labels.imageOf(activeIndex + 1, images.length)}
                </span>
              </div>
            </div>
          </>
        )}

        {/* Detail side */}
        <div className="flex w-full flex-col justify-center p-6 text-white sm:p-10 md:w-2/5 md:p-12 md:overflow-y-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-300/90">
            {categoryLabel || labels.division}
          </p>
          <h3 className="mt-2.5 font-display text-2xl font-semibold leading-tight sm:text-3xl md:text-4xl">
            {title}
          </h3>
          <p className="mt-2 text-xs sm:text-sm font-medium text-white/60">{shortDesc}</p>
          <div className="mt-4 sm:mt-6 h-px w-12 bg-emerald-400/60" />
          <p className="mt-4 sm:mt-6 text-sm sm:text-base leading-6 sm:leading-7 text-white/90">
            {detail}
          </p>

          {actionLink && (
            <div className="mt-6">
              <Link
                to={actionLink.to}
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-xl gradient-emerald px-5 py-2.5 text-xs font-semibold text-primary-foreground shadow-elegant transition hover:opacity-95 active:scale-95"
              >
                <span>{actionLink.label}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}

          {images.length > 1 && (
            <div className="mt-6 sm:mt-8 flex flex-col gap-2">
              <span className="text-[11px] font-medium uppercase tracking-wider text-white/50">
                {labels.thumbnails}
              </span>
              <div className="flex flex-wrap gap-2">
                {images.map((thumbSrc, idx) => (
                  <button
                    key={thumbSrc}
                    type="button"
                    onClick={() => onNavigate(idx)}
                    aria-label={labels.imageOf(idx + 1, images.length)}
                    className={`relative h-12 w-14 overflow-hidden rounded-xl border transition-all duration-200 ${
                      idx === activeIndex
                        ? "border-emerald ring-2 ring-emerald/50 scale-105 shadow-md"
                        : "border-white/20 opacity-60 hover:opacity-100 hover:border-white/40"
                    }`}
                  >
                    <img src={thumbSrc} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return typeof document !== "undefined" ? createPortal(content, document.body) : content;
}

function Index() {
  const { t, language } = useI18n();
  const [divisions, setDivisions] = useState(DIVISIONS);
  const [partners, setPartners] = useState(PARTNERS);
  const [heroSlides, setHeroSlides] = useState<{ src: string; alt: string }[]>(HERO_SLIDES);
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  // Slides that have been shown (or are next) keep their image; the rest are not downloaded yet.
  const loadedSlides = useRef(new Set<number>());
  loadedSlides.current.add(activeHeroSlide);
  loadedSlides.current.add((activeHeroSlide + 1) % heroSlides.length);

  useEffect(() => {
    getDivisions().then(setDivisions);
    getPartners().then(setPartners);

    // Fetch dynamic hero slides from CMS
    cmsClient.getHeroSlides().then((slides) => {
      const active = slides.filter((s) => s.active);
      if (active.length > 0) {
        setHeroSlides(active.map((s) => ({ src: s.src, alt: s.alt || s.title })));
      }
    });

    const handleCmsUpdate = () => {
      cmsClient.getHeroSlides().then((slides) => {
        const active = slides.filter((s) => s.active);
        if (active.length > 0) {
          setHeroSlides(active.map((s) => ({ src: s.src, alt: s.alt || s.title })));
        }
      });
    };
    window.addEventListener("mashariki_cms_change", handleCmsUpdate);
    return () => window.removeEventListener("mashariki_cms_change", handleCmsUpdate);
  }, []);

  useEffect(() => {
    if (heroPaused || heroSlides.length < 2) return;
    const timer = window.setInterval(() => {
      setActiveHeroSlide((current) => (current + 1) % heroSlides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [heroPaused, heroSlides.length]);
  const greenEnergyImages = [
    IMG.solarParkingCanopy,
    IMG.solarHomeDiagram,
    IMG.smartCityDiagram,
    IMG.batteryStorage,
  ];
  const greenEnergyCards = greenEnergyImages.map((image, index) => ({
    title: t(`greenEnergy.cards.${index}.title`),
    description: t(`greenEnergy.cards.${index}.description`),
    image,
  }));

  const [lightbox, setLightbox] = useState<LightboxData | null>(null);

  const openDivisionLightbox = (name: string, shortDesc: string) => {
    const images = DIVISION_IMAGES[name];
    if (!images || images.length === 0) return;
    const key = DIVISION_KEY_MAP[name];
    const translatedName = key ? t(`divisions.${key}.name`) : name;
    const translatedDetail = key ? t(`divisions.${key}.detail`) : shortDesc;
    setLightbox({
      images,
      activeIndex: 0,
      title: translatedName,
      shortDesc,
      detail: translatedDetail,
      categoryLabel: t("home.division"),
      actionLink: { to: "/contact", label: t("cta.talkToTeam") },
    });
  };

  const openGreenEnergyLightbox = (index: number) => {
    const card = greenEnergyCards[index];
    if (!card) return;
    const detail = t(`greenEnergy.cards.${index}.detail`);
    setLightbox({
      images: [card.image],
      activeIndex: 0,
      title: card.title,
      shortDesc: card.description,
      detail: detail || card.description,
      categoryLabel: t("greenEnergy.eyebrow"),
      actionLink: { to: "/solutions", label: t("cta.exploreSolutions") },
    });
  };

  return (
    <>
      {/* HERO */}
      <section className="relative isolate min-h-[90vh] sm:min-h-screen overflow-hidden bg-black flex items-center justify-center">
        {/* HERO BACKGROUND IMAGES WITH SMOOTH CINEMATIC CROSSFADE */}
        <div className="absolute inset-0 z-0">
          {heroSlides.map((slide, index) => (
            <div
              key={slide.src}
              className={`absolute inset-0 transition-all duration-1000 ease-out ${
                index === activeHeroSlide
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-105 pointer-events-none"
              }`}
            >
              {loadedSlides.current.has(index) && (
                <img
                  src={slide.src}
                  alt={index === activeHeroSlide ? slide.alt : ""}
                  aria-hidden={index !== activeHeroSlide}
                  fetchPriority={index === 0 ? "high" : "low"}
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />
              )}

              {/* Luminous darkening gradient: protects text contrast while keeping photo colors brilliant */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/35" />
            </div>
          ))}
        </div>

        {/* FLOATING LEFT & RIGHT ARROWS */}
        <button
          type="button"
          onClick={() =>
            setActiveHeroSlide((activeHeroSlide - 1 + heroSlides.length) % heroSlides.length)
          }
          aria-label="Previous slide"
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 hidden h-9 w-9 sm:grid sm:h-12 sm:w-12 place-items-center rounded-full border border-white/20 bg-black/45 text-white shadow-xl backdrop-blur-md transition hover:bg-black/80 hover:scale-105 active:scale-95"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={() => setActiveHeroSlide((activeHeroSlide + 1) % heroSlides.length)}
          aria-label="Next slide"
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 hidden h-9 w-9 sm:grid sm:h-12 sm:w-12 place-items-center rounded-full border border-white/20 bg-black/45 text-white shadow-xl backdrop-blur-md transition hover:bg-black/80 hover:scale-105 active:scale-95"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* HERO CONTENT */}
        <div className="relative z-10 mx-auto flex min-h-[90vh] sm:min-h-screen max-w-5xl flex-col items-center justify-center px-4 pt-20 pb-24 text-center sm:px-6 lg:px-8">
          <FadeUp>
            {/* Brand Eyebrow Badge */}
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-black/50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.3em] text-emerald-300 backdrop-blur-md shadow-lg">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              {t("hero.brand")}
            </div>

            {/* Main Title */}
            <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white [text-shadow:0_4px_24px_rgba(0,0,0,0.9)] leading-[1.08]">
              {t("hero.title")}
            </h1>

            {/* Subtitle */}
            <p className="mx-auto mt-4 max-w-2xl text-base sm:text-xl md:text-2xl font-medium text-white/95 [text-shadow:0_2px_12px_rgba(0,0,0,0.9)] leading-relaxed">
              {t("hero.subtitle")}
            </p>

            {/* Description */}
            <p className="mx-auto mt-3 max-w-xl text-xs sm:text-base text-zinc-200/90 [text-shadow:0_2px_8px_rgba(0,0,0,0.9)] line-clamp-3 sm:line-clamp-none">
              {t("hero.description")}
            </p>

            {/* CTA Buttons */}
            <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/solutions"
                className="inline-flex items-center justify-center rounded-full gradient-emerald px-6 py-3 text-xs sm:text-sm font-semibold text-primary-foreground shadow-elegant hover:scale-105 active:scale-95 transition"
              >
                {t("cta.exploreSolutions")}
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center justify-center rounded-full border border-white/30 bg-black/40 px-6 py-3 text-xs sm:text-sm font-semibold text-white backdrop-blur-md hover:bg-white/20 active:scale-95 transition shadow-lg"
              >
                {t("nav.products")}
              </Link>
            </div>
          </FadeUp>
        </div>

        {/* BOTTOM SLIDER INDICATOR BAR */}
        <div className="absolute bottom-6 left-4 z-20 flex items-center sm:left-1/2 sm:-translate-x-1/2 gap-2 rounded-full border border-white/20 bg-black/60 px-3.5 py-1.5 backdrop-blur-md shadow-2xl">
          {/* Pause / Play */}
          <button
            type="button"
            onClick={() => setHeroPaused(!heroPaused)}
            aria-label={heroPaused ? "Resume slideshow" : "Pause slideshow"}
            className="grid h-6 w-6 place-items-center rounded-full text-white/80 transition hover:bg-white/20 hover:text-white"
          >
            {heroPaused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
          </button>

          <span className="h-3 w-px bg-white/20" />

          {/* Dots */}
          <div className="flex items-center gap-1.5">
            {heroSlides.map((slide, index) => (
              <button
                key={slide.src}
                type="button"
                onClick={() => setActiveHeroSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  index === activeHeroSlide
                    ? "w-6 bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]"
                    : "w-1.5 bg-white/40 hover:bg-white/80"
                }`}
              />
            ))}
          </div>

          <span className="h-3 w-px bg-white/20" />

          {/* Slide counter */}
          <span className="text-[11px] font-mono font-medium text-emerald-300">
            {activeHeroSlide + 1} / {heroSlides.length}
          </span>
        </div>

        {/* Scroll cue */}
        <div aria-hidden="true" className="hero-scroll-cue hidden sm:block" />
      </section>

      {/* HOW THE GROUP IS BUILT: THINDA + THINKO = MASHARIKI LIFE */}
      <Section className="pb-6">
        <BrandUnion />
      </Section>

      <Section className="pt-2">
        <SectionHeader
          eyebrow={t("greenEnergy.eyebrow")}
          title={t("greenEnergy.title")}
          subtitle={t("greenEnergy.subtitle")}
        />
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 sm:gap-6">
          {greenEnergyCards.map((card, index) => (
            <FadeUp key={card.title} delay={index * 0.06}>
              <button
                type="button"
                onClick={() => openGreenEnergyLightbox(index)}
                className="group w-full text-left overflow-hidden rounded-2xl border border-border/80 bg-card/90 sm:bg-card/70 backdrop-blur-md shadow-lg transition-all duration-300 ease-in-out hover:-translate-y-1.5 hover:border-emerald/60 hover:shadow-2xl active:scale-[0.98] cursor-pointer flex flex-col h-full"
              >
                <div className="relative h-48 w-full overflow-hidden bg-secondary/50 dark:bg-black/40">
                  <img
                    src={card.image}
                    loading="lazy"
                    decoding="async"
                    alt={card.title}
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = IMG.solarParkingCanopy;
                    }}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent sm:opacity-0 sm:group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-3 right-3 rounded-full border border-white/20 bg-black/75 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md flex items-center gap-1.5 shadow-md">
                    <span>{t("home.discover")}</span>
                    <ArrowUpRight className="h-3 w-3 text-emerald" />
                  </div>
                </div>
                <div className="p-5 flex flex-1 flex-col justify-between">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-emerald transition-colors">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground line-clamp-3">
                      {card.description}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center text-xs font-semibold text-emerald">
                    <span>{t("gallery.viewDetails")} →</span>
                  </div>
                </div>
              </button>
            </FadeUp>
          ))}
        </div>
      </Section>

      {/* THREE CORE BUSINESS SECTORS */}
      <Section className="pt-6">
        <SectionHeader
          eyebrow={pick(SECTORS.eyebrow, language)}
          title={pick(SECTORS.title, language)}
          subtitle={pick(SECTORS.subtitle, language)}
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {SECTORS.items.map((sector, i) => (
            <Reveal key={sector.to} distance={36} delay={i * 0.1} className="h-full">
              <Link
                to={sector.to}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border/80 bg-card transition hover:-translate-y-1 hover:border-emerald hover:shadow-elegant"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={sector.image}
                    alt={pick(sector.name, language)}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-mono text-xs text-emerald">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold">
                    {pick(sector.name, language)}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">
                    {pick(sector.text, language)}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-emerald">
                    {pick(SECTORS.learnMore, language)}
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* SHOWROOM */}
      <Section className="pt-6">
        <div className="grid gap-10 lg:grid-cols-5 lg:items-start">
          <div className="lg:col-span-2">
            <SectionHeader
              eyebrow={pick(SHOWROOM.eyebrow, language)}
              title={pick(SHOWROOM.title, language)}
              subtitle={pick(SHOWROOM.address, language)}
            />
            <a
              href={SHOWROOM.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-border/80 px-6 py-3 text-sm font-medium transition hover:-translate-y-0.5 hover:border-emerald hover:text-emerald"
            >
              <MapPin className="h-4 w-4" /> {pick(SHOWROOM.directions, language)}
            </a>
          </div>
          <ol className="space-y-4 overflow-x-clip lg:col-span-3">
            {SHOWROOM.floors.map((floor, i) => (
              <li key={floor.level}>
                <Reveal
                  direction="right"
                  distance={40}
                  delay={i * 0.1}
                  className="flex gap-5 rounded-2xl border border-border/80 bg-card p-5 sm:p-6"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl gradient-emerald font-display text-base font-semibold text-primary-foreground">
                    {floor.level}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold">
                      {pick(floor.name, language)}
                    </h3>
                    <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                      {pick(floor.text, language)}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section className="pt-6">
        <div className="space-y-10">
          <div>
            <SectionHeader
              eyebrow={t("ecosystem.whatWeDo.eyebrow")}
              title={t("ecosystem.whatWeDo.title")}
            />
            <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {divisions.map((d: any, i) => {
                const images = DIVISION_IMAGES[d.name];
                const hasImages = images && images.length > 0;
                const divisionKey = DIVISION_KEY_MAP[d.name];
                const name = divisionKey ? t(`divisions.${divisionKey}.name`) : d.name;
                const desc = divisionKey ? t(`divisions.${divisionKey}.desc`) : d.desc;

                return (
                  <FadeUp key={d.name} delay={(i % 5) * 0.05}>
                    <button
                      type="button"
                      onClick={() => hasImages && openDivisionLightbox(d.name, desc)}
                      disabled={!hasImages}
                      aria-label={hasImages ? `${t("home.discover")}: ${name}` : undefined}
                      className="group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-card text-left transition hover:border-emerald hover:shadow-elegant disabled:cursor-default cursor-pointer active:scale-[0.98]"
                    >
                      {/* Image fills the top of the card, edge to edge */}
                      {hasImages && (
                        <div className="relative h-28 sm:h-36 w-full overflow-hidden bg-secondary/50 dark:bg-black/40">
                          <img
                            src={images[0]}
                    loading="lazy"
                    decoding="async"
                            alt={name}
                            onError={(e) => {
                              (e.currentTarget as HTMLImageElement).src = IMG.hqBuilding;
                            }}
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                          />
                          {images.length > 1 && (
                            <div className="absolute top-2 right-2 rounded-md bg-black/70 px-1.5 py-0.5 text-[10px] font-mono text-white backdrop-blur-sm shadow-sm">
                              +{images.length}
                            </div>
                          )}
                          <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-card to-transparent" />
                          <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition group-hover:bg-black/35 group-hover:opacity-100">
                            <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-medium text-black shadow-sm">
                              {t("gallery.viewDetails")}
                            </span>
                          </div>
                        </div>
                      )}

                      <div className="flex flex-1 flex-col p-4 sm:p-5">
                        <div className="mb-3 grid h-8 w-8 sm:h-10 sm:w-10 place-items-center rounded-xl gradient-emerald text-base sm:text-lg text-primary-foreground">
                          <DivisionIcon name={d.name} />
                        </div>
                        <h3 className="font-display text-sm sm:text-base font-semibold text-foreground">
                          {name}
                        </h3>
                        <p className="mt-1.5 text-xs text-muted-foreground line-clamp-2">{desc}</p>
                        <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald">
                          {t("gallery.viewDetails")} →
                        </span>
                      </div>
                    </button>
                  </FadeUp>
                );
              })}
            </div>
          </div>

          <div>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeader
                eyebrow={t("ecosystem.selectedWork.eyebrow")}
                title={t("ecosystem.selectedWork.title")}
              />
              <CtaLink to="/projects" variant="outline">
                {t("home.allProjects")} <ArrowRight className="h-4 w-4" />
              </CtaLink>
            </div>
            <div className="mt-8">
              <Gallery items={GALLERY.slice(0, 6)} showFilter={false} />
            </div>
          </div>

          <div>
            <SectionHeader
              align="center"
              eyebrow={t("ecosystem.trustedWith.eyebrow")}
              title={t("ecosystem.trustedWith.title")}
            />
            <div className="mt-8 grid grid-cols-3 gap-6 sm:grid-cols-4 md:grid-cols-6">
              {partners.map((p, i) => (
                <Reveal
                  key={p}
                  distance={20}
                  scale={0.92}
                  delay={(i % 6) * 0.05}
                  className="rounded-xl border border-border/60 bg-card px-4 py-6 text-center font-display text-sm font-semibold text-muted-foreground transition hover:text-foreground"
                >
                  {p}
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {lightbox && (
        <DivisionLightbox
          data={lightbox}
          onClose={() => setLightbox(null)}
          onNavigate={(index) =>
            setLightbox((prev) => (prev ? { ...prev, activeIndex: index } : prev))
          }
          labels={{
            division: t("home.division"),
            closeFullscreen: t("home.closeFullscreen"),
            scrollHint: t("home.scrollHint"),
            previousImage: t("home.previousImage"),
            nextImage: t("home.nextImage"),
            thumbnails: t("home.thumbnails"),
            imageOf: (current, total) =>
              t("home.imageOf")
                .replace("{current}", String(current))
                .replace("{total}", String(total)),
          }}
        />
      )}
      <ScrollVideo />
      <section
        data-scroll-video-cta
        className="relative z-10 -mt-[100svh] min-h-[100svh] bg-background px-4 py-20 sm:px-6 sm:py-28 lg:px-8 motion-reduce:mt-0 motion-reduce:min-h-0"
      >
        <Reveal
          distance={48}
          scale={0.96}
          className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-border/60 gradient-emerald p-10 text-primary-foreground sm:p-16"
        >
          <div className="relative max-w-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-primary-foreground/70">
              {t("cta.prefix")}
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-tight sm:text-5xl">
              {t("cta.title")}
            </h2>
            <p className="mt-4 text-primary-foreground/80">{t("cta.description")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CtaLink to="/contact" variant="gold">
                {t("cta.talkToTeam")} <ArrowRight className="h-4 w-4" />
              </CtaLink>
              <CtaLink to="/solutions" variant="ghost">
                {t("cta.exploreSolutions")}
              </CtaLink>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
