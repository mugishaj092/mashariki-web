"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  AudioLines,
  Beer,
  ChevronLeft,
  ChevronRight,
  MapPin,
  MonitorPlay,
  Phone,
  Sparkles,
  Tent,
  Trees,
  Users,
  X,
} from "lucide-react";
import menuPdfAsset from "@/assets/menu.pdf.asset.json";
import { Reveal } from "@/components/site/motion/Reveal";
import { TextReveal } from "@/components/site/motion/TextReveal";
import { EASE_OUT, staggerContainer, staggerItem } from "@/lib/motion";
import { useI18n } from "@/lib/i18n/i18n";
import { SiteImage } from "@/components/site/SiteImage";
import { imageAttrs } from "@/lib/optimized-image";

// Real photos of the venue, each used once and in the section it shows.
const G = (name: string) => `/groove/${name}.jpg`;

type Bi = { en: string; zh: string };
const t = (text: Bi, zh: boolean) => (zh ? text.zh : text.en);

const SPACES: { name: Bi; text: Bi; image: string; icon: typeof Trees }[] = [
  {
    name: { en: "The garden terrace", zh: "花园露台" },
    text: {
      en: "Tables and parasols on a wooden deck around a giant tree wrapped in warm lights.",
      zh: "木质露台上的餐桌与遮阳伞，环绕着一棵缠满暖光灯的大树。",
    },
    image: "terrace-dusk",
    icon: Trees,
  },
  {
    name: { en: "The big screen", zh: "户外大屏" },
    text: {
      en: "A large outdoor LED screen with stage lights on the lawn, for live matches and events.",
      zh: "草坪上配有舞台灯的户外大型 LED 屏，适合观看直播赛事与举办活动。",
    },
    image: "screen-lawn",
    icon: MonitorPlay,
  },
  {
    name: { en: "The container bar", zh: "集装箱酒吧" },
    text: {
      en: "Our orange container bar serves cold craft beer on tap and drinks from the fridge.",
      zh: "橙色集装箱酒吧，供应冰镇精酿鲜啤与各式饮品。",
    },
    image: "bar-golden",
    icon: Beer,
  },
  {
    name: { en: "Garden tents", zh: "花园帐篷" },
    text: {
      en: "Private tents with a table and chairs for families, friends and small groups.",
      zh: "配有桌椅的私密帐篷，适合家庭、朋友与小型聚会。",
    },
    image: "tent",
    icon: Tent,
  },
];

const PILLARS: { title: Bi; copy: Bi; icon: typeof AudioLines }[] = [
  {
    title: { en: "Lighting and screens in real use", zh: "灯光与屏幕的真实应用" },
    copy: {
      en: "Tree lighting, string lights, LED strips, stage lights and a large outdoor LED screen, all working every night.",
      zh: "大树亮化、灯串、LED 灯带、舞台灯与户外大型 LED 屏，每晚真实运行。",
    },
    icon: AudioLines,
  },
  {
    title: { en: "A place to meet partners", zh: "与合作伙伴相聚之所" },
    copy: {
      en: "Clients, partners and creators can see Mashariki Life lighting and display technology in a relaxed setting.",
      zh: "客户、合作伙伴与创作者可在轻松的环境中亲身体验 Mashariki Life 的照明与显示技术。",
    },
    icon: Users,
  },
  {
    title: { en: "Events and screenings", zh: "活动与观赛" },
    copy: {
      en: "Match nights, launches, gatherings and private bookings on the lawn and the terrace.",
      zh: "在草坪与露台举办观赛之夜、发布会、聚会与私人预订。",
    },
    icon: MonitorPlay,
  },
];

// Gallery: the photos not used above, from day to night.
const GALLERY = [
  "garden-day",
  "entrance-night",
  "screen-closeup",
  "screen-umbrellas-teal",
  "bar-night",
];

function Parallax({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.img
        {...imageAttrs(src, "(min-width: 1024px) 50vw, 100vw")}
        alt={alt}
        loading="lazy"
        decoding="async"
        style={reduced ? undefined : { y, scale: 1.16 }}
        className="h-full w-full object-cover"
      />
    </div>
  );
}

function Lightbox({
  index,
  onClose,
  onMove,
}: {
  index: number;
  onClose: () => void;
  onMove: (i: number) => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onMove((index + 1) % GALLERY.length);
      if (e.key === "ArrowLeft") onMove((index - 1 + GALLERY.length) % GALLERY.length);
    };
    window.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [index, onClose, onMove]);

  const button =
    "grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/30";
  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Mashariki Groove"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 p-4"
    >
      <motion.img
        key={GALLERY[index]}
        {...imageAttrs(G(GALLERY[index]))}
        alt="Mashariki Groove"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, ease: EASE_OUT }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[86vh] max-w-full rounded-2xl object-contain shadow-2xl"
      />
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className={`${button} absolute right-4 top-4`}
      >
        <X className="h-5 w-5" />
      </button>
      <button
        type="button"
        aria-label="Previous"
        onClick={(e) => {
          e.stopPropagation();
          onMove((index - 1 + GALLERY.length) % GALLERY.length);
        }}
        className={`${button} absolute left-3 top-1/2 -translate-y-1/2`}
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        aria-label="Next"
        onClick={(e) => {
          e.stopPropagation();
          onMove((index + 1) % GALLERY.length);
        }}
        className={`${button} absolute right-3 top-1/2 -translate-y-1/2`}
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </motion.div>
  );
}

export function MasharikiGroove() {
  const { language } = useI18n();
  const zh = language === "zh";
  const reduced = useReducedMotion();
  const [open, setOpen] = useState<number | null>(null);

  // Hero: the photo drifts and the text lifts away while scrolling past.
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.18]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <div className="bg-[#f7fff9] text-[#0f2d1b]">
      {/* HERO */}
      <section
        ref={heroRef}
        className="relative isolate flex min-h-[92svh] items-end overflow-hidden bg-[#06140c] text-white"
      >
        <motion.img
          {...imageAttrs(G("screen-night"))}
          alt={
            zh
              ? "夜晚的 Mashariki Groove：亮灯大树、户外大屏与露台"
              : "Mashariki Groove at night: the lit tree, the big screen and the terrace"
          }
          fetchPriority="high"
          style={reduced ? undefined : { y: heroY, scale: heroScale }}
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#06140c] via-[#06140c]/45 to-[#06140c]/20" />

        <motion.div
          style={reduced ? undefined : { y: textY, opacity: textOpacity }}
          className="mx-auto w-full max-w-7xl px-4 pb-16 pt-28 sm:px-6 sm:pb-24 lg:px-8"
        >
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
            className="mb-10 hidden w-fit items-center gap-1 rounded-full border border-white/15 bg-black/30 px-2 py-1.5 backdrop-blur sm:flex"
          >
            <SiteImage
              sizes="32px"
              src="/logo.png"
              alt="Mashariki Groove"
              className="mr-1 h-8 w-8 rounded-full bg-white object-contain p-0.5"
            />
            {[
              ["#spaces", zh ? "空间" : "Spaces"],
              ["#menu", zh ? "菜单" : "Menu"],
              ["#gallery", zh ? "图片" : "Gallery"],
              ["#booking", zh ? "预订" : "Bookings"],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="rounded-full px-3 py-1.5 text-sm font-medium text-white/90 transition hover:bg-white/15"
              >
                {label}
              </a>
            ))}
          </motion.nav>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE_OUT }}
            className="flex w-fit items-center gap-2 rounded-full border border-[#8fe0a3]/40 bg-[#1f7a4e]/50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#dff8e8] backdrop-blur"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#8fe0a3]" />
            {zh ? "花园休闲酒吧 · 基加利" : "Garden lounge & bar · Kigali"}
          </motion.p>
          <TextReveal
            as="h1"
            onView={false}
            delay={0.2}
            stagger={0.05}
            text="Mashariki Groove"
            className="mt-5 font-display text-5xl font-semibold leading-[0.95] sm:text-7xl lg:text-8xl"
          />
          <TextReveal
            onView={false}
            delay={0.55}
            text={
              zh
                ? "在一棵缠满灯光的大树下，品尝集装箱酒吧的冰镇精酿，在户外大屏前观看直播赛事。"
                : "Under a giant tree wrapped in lights: cold craft beer from the container bar and live matches on the big outdoor screen."
            }
            className="mt-6 max-w-2xl text-lg text-white/85 sm:text-xl"
          />
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1, ease: EASE_OUT }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a
              href="#booking"
              className="inline-flex items-center gap-2 rounded-full bg-[#2f9f5a] px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#267847]"
            >
              {zh ? "预订座位或活动" : "Book a table or event"} <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#spaces"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/20"
            >
              {zh ? "探索空间" : "Explore the spaces"}
            </a>
          </motion.div>
        </motion.div>
        <div aria-hidden="true" className="hero-scroll-cue hero-scroll-cue-light" />
      </section>

      {/* DAY TO NIGHT */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="max-w-3xl">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#2f9f5a]">
              {zh ? "从白天到夜晚" : "From day to night"}
            </p>
          </Reveal>
          <TextReveal
            as="h2"
            text={
              zh
                ? "阳光下的花园，灯光里的夜晚。"
                : "A sunny garden by day. A glowing lounge by night."
            }
            className="mt-3 font-display text-4xl font-semibold leading-tight sm:text-5xl"
          />
        </div>
        <div className="mt-10 grid gap-5 overflow-x-clip md:grid-cols-2">
          <Reveal direction="left" distance={56}>
            <figure className="group relative overflow-hidden rounded-3xl">
              <Parallax
                src={G("garden-golden")}
                alt={
                  zh
                    ? "傍晚阳光下的花园与集装箱酒吧"
                    : "The garden and container bar in the evening sun"
                }
                className="aspect-[4/3]"
              />
              <figcaption className="absolute bottom-4 left-4 rounded-full bg-white/90 px-4 py-1.5 text-sm font-semibold text-[#0f2d1b]">
                {zh ? "白天" : "By day"}
              </figcaption>
            </figure>
          </Reveal>
          <Reveal direction="right" distance={56} delay={0.1}>
            <figure className="group relative overflow-hidden rounded-3xl">
              <Parallax
                src={G("garden-night")}
                alt={zh ? "夜晚亮灯的大树与集装箱" : "The lit tree and containers at night"}
                className="aspect-[4/3]"
              />
              <figcaption className="absolute bottom-4 left-4 rounded-full bg-[#0f2d1b]/90 px-4 py-1.5 text-sm font-semibold text-white">
                {zh ? "夜晚" : "By night"}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* SPACES */}
      <section id="spaces" className="border-y border-[#d7ebdd] bg-[#f0f9f2]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="max-w-3xl">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#2f9f5a]">
                {zh ? "我们的空间" : "Our spaces"}
              </p>
            </Reveal>
            <TextReveal
              as="h2"
              text={zh ? "四种方式，享受 Groove。" : "Four ways to enjoy the Groove."}
              className="mt-3 font-display text-4xl font-semibold leading-tight sm:text-5xl"
            />
          </div>
          <motion.ul
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="mt-12 grid gap-6 sm:grid-cols-2"
          >
            {SPACES.map((space) => {
              const Icon = space.icon;
              const name = t(space.name, zh);
              return (
                <motion.li
                  key={space.image}
                  variants={staggerItem(36, 0.7)}
                  className="group overflow-hidden rounded-3xl border border-[#d7ebdd] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <SiteImage
                      src={G(space.image)}
                      sizes="(min-width: 640px) 50vw, 100vw"
                      alt={name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex gap-4 p-6">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#e8f7eb] text-[#2f9f5a]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-2xl font-semibold">{name}</h3>
                      <p className="mt-2 text-sm leading-6 text-[#476a53]">{t(space.text, zh)}</p>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </motion.ul>
        </div>
      </section>

      {/* BAR MENU */}
      <section id="menu" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="grid items-center gap-10 overflow-x-clip lg:grid-cols-2">
          <Reveal direction="left" distance={56} className="relative">
            <Parallax
              src={G("bar-dusk")}
              alt={
                zh
                  ? "黄昏时的集装箱酒吧与精酿啤酒龙头"
                  : "The container bar at dusk with craft beer taps"
              }
              className="aspect-[4/3] rounded-3xl"
            />
            <motion.img
              {...imageAttrs(G("bar-day"), "(min-width: 1024px) 20vw, 40vw")}
              alt={zh ? "傍晚阳光下的集装箱酒吧" : "The container bar in the evening sun"}
              loading="lazy"
              initial={{ opacity: 0, y: 40, rotate: 4 }}
              whileInView={{ opacity: 1, y: 0, rotate: -3 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, delay: 0.25, ease: EASE_OUT }}
              className="absolute -bottom-8 -right-2 hidden w-2/5 rounded-2xl border-4 border-[#f7fff9] shadow-2xl sm:block"
            />
          </Reveal>
          <div>
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#2f9f5a]">
                {zh ? "饮品菜单" : "Drinks menu"}
              </p>
            </Reveal>
            <TextReveal
              as="h2"
              text={
                zh ? "从冰镇精酿到威士忌与香槟。" : "From cold craft beer to whisky and champagne."
              }
              className="mt-3 font-display text-4xl font-semibold leading-tight sm:text-5xl"
            />
            <Reveal delay={0.15}>
              <p className="mt-5 text-lg leading-8 text-[#476a53]">
                {zh
                  ? "集装箱酒吧供应冰镇精酿鲜啤，饮品菜单还有软饮、各式啤酒、威士忌、葡萄酒、香槟与伏特加。在露台、草坪或帐篷里慢慢享用。"
                  : "The container bar pours cold fresh craft beer on tap. The drinks menu also has soft drinks, beers, whisky, wine, champagne and vodka. Enjoy them on the terrace, on the lawn or in a tent."}
              </p>
              <a
                href={menuPdfAsset.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#0f2d1b] px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#173e27]"
              >
                {zh ? "查看菜单（PDF）" : "View the menu (PDF)"} <ArrowRight className="h-4 w-4" />
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* TECHNOLOGY */}
      <section className="bg-[#0b1f14] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 overflow-x-clip px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-2 lg:px-8">
          <div>
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#8fe0a3]">
                {zh ? "我们的技术" : "Our technology"}
              </p>
            </Reveal>
            <TextReveal
              as="h2"
              text={
                zh ? "灯光、屏幕与好时光，在此相遇。" : "Where light, screens and good times meet."
              }
              className="mt-3 font-display text-4xl font-semibold leading-tight sm:text-5xl"
            />
            <motion.ul
              variants={staggerContainer(0.12)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="mt-10 space-y-4"
            >
              {PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.li
                    key={item.title.en}
                    variants={staggerItem(24)}
                    className="flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-5"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#2f9f5a] text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold">{t(item.title, zh)}</h3>
                      <p className="mt-1 text-sm leading-6 text-white/70">{t(item.copy, zh)}</p>
                    </div>
                  </motion.li>
                );
              })}
            </motion.ul>
          </div>
          <Reveal direction="right" distance={56} scale={0.95}>
            <Parallax
              src={G("screen-umbrellas")}
              alt={zh ? "遮阳伞下观看户外大屏" : "Watching the big screen from under the parasols"}
              className="aspect-[4/3] rounded-3xl"
            />
          </Reveal>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="max-w-3xl">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#2f9f5a]">
              {zh ? "图片" : "Gallery"}
            </p>
          </Reveal>
          <TextReveal
            as="h2"
            text={zh ? "Groove 的一天。" : "A day at the Groove."}
            className="mt-3 font-display text-4xl font-semibold leading-tight sm:text-5xl"
          />
        </div>
        <motion.div
          variants={staggerContainer(0.06)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-10 columns-2 gap-4 lg:columns-3 [&>*]:mb-4"
        >
          {GALLERY.map((name, i) => (
            <motion.button
              key={name}
              type="button"
              variants={staggerItem(30)}
              onClick={() => setOpen(i)}
              aria-label={zh ? `查看图片 ${i + 1}` : `Open photo ${i + 1}`}
              className="group block w-full break-inside-avoid overflow-hidden rounded-2xl"
            >
              <SiteImage
                sizes="(min-width: 1024px) 33vw, 100vw"
                src={G(name)}
                alt="Mashariki Groove"
                loading="lazy"
                decoding="async"
                className="w-full transition duration-700 group-hover:scale-105"
              />
            </motion.button>
          ))}
        </motion.div>
      </section>

      {/* BOOKING */}
      <section id="booking" className="relative isolate overflow-hidden text-white">
        <Parallax src={G("garden-dusk")} alt="" className="absolute inset-0 -z-10" />
        <div className="absolute inset-0 -z-10 bg-[#06140c]/75" />
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#8fe0a3]">
                  {zh ? "预订" : "Bookings"}
                </p>
              </Reveal>
              <TextReveal
                as="h2"
                text={
                  zh ? "来 Groove 度过您的下一个夜晚。" : "Spend your next evening at the Groove."
                }
                className="mt-3 font-display text-4xl font-semibold leading-tight sm:text-5xl"
              />
              <Reveal delay={0.15}>
                <p className="mt-5 text-lg leading-8 text-white/80">
                  {zh
                    ? "预订桌位、帐篷、观赛之夜或私人活动，我们的团队会为您安排一切。"
                    : "Book a table, a tent, a match night or a private event, and our team will arrange everything."}
                </p>
              </Reveal>
            </div>
            <Reveal direction="right" distance={40}>
              <div className="rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur sm:p-8">
                <ul className="space-y-3 text-sm">
                  <li className="rounded-2xl bg-white/10 p-4">
                    <p className="font-semibold">{zh ? "桌位与帐篷" : "Tables and tents"}</p>
                    <p className="mt-1 text-white/70">
                      {zh
                        ? "适合朋友、家庭与小型聚会。"
                        : "For friends, families and small groups."}
                    </p>
                  </li>
                  <li className="rounded-2xl bg-white/10 p-4">
                    <p className="font-semibold">{zh ? "活动与观赛" : "Events and screenings"}</p>
                    <p className="mt-1 text-white/70">
                      {zh
                        ? "观赛之夜、发布会与私人派对。"
                        : "Match nights, launches and private parties."}
                    </p>
                  </li>
                </ul>
                <address className="mt-5 space-y-1 text-sm not-italic text-white/80">
                  <p className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8fe0a3]" />
                    {zh
                      ? "卢旺达基加利 Gasabo 区 KG 108 St 9 号"
                      : "KG 108 St, No. 9, Gasabo District, Kigali, Rwanda"}
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone className="h-4 w-4 shrink-0 text-[#8fe0a3]" />
                    <a href="tel:+250720966666" className="hover:underline">
                      0720 966 666
                    </a>
                  </p>
                </address>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-[#2f9f5a] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#267847]"
                  >
                    {zh ? "联系团队" : "Contact the team"} <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href="mailto:masharikigroove@gmail.com"
                    className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    masharikigroove@gmail.com
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {open !== null && <Lightbox index={open} onClose={() => setOpen(null)} onMove={setOpen} />}
      </AnimatePresence>
    </div>
  );
}
