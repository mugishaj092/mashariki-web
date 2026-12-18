"use client";

import { useRef, type ReactNode } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Equal, Plus } from "lucide-react";
import { BRAND_LOGOS, UNION, pick } from "@/lib/brand-pages";
import { EASE_OUT } from "@/lib/motion";
import { useI18n } from "@/lib/i18n/i18n";
import { SiteImage } from "@/components/site/SiteImage";
import { imageAttrs } from "@/lib/optimized-image";

type Brand = "thinda" | "thinko";

/** Image that drifts slowly inside its frame while the frame crosses the screen. */
export function ParallaxImage({
  src,
  alt,
  className = "",
  strength = 8,
}: {
  src: string;
  alt: string;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.img
        {...imageAttrs(src)}
        alt={alt}
        loading="lazy"
        style={reduced ? undefined : { y, scale: 1 + (strength * 2) / 100 }}
        className="h-full w-full object-cover"
      />
    </div>
  );
}

/** Page hero with the brand logo; the background photo moves and fades on scroll. */
export function BrandHero({
  logo,
  logoAlt,
  eyebrow,
  title,
  subtitle,
  image,
  children,
}: {
  logo: string;
  logoAlt: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.18]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <motion.img
          {...imageAttrs(image)}
          alt=""
          loading="eager"
          style={reduced ? undefined : { y: imageY, scale: imageScale }}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/75 via-background/70 to-background" />
      </div>
      <motion.div
        style={reduced ? undefined : { y: textY, opacity: textOpacity }}
        className="mx-auto max-w-7xl px-4 pb-24 pt-32 sm:px-6 sm:pb-32 sm:pt-40 lg:px-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE_OUT }}
        >
          <span className="inline-flex rounded-2xl bg-white px-5 py-3 shadow-lg ring-1 ring-black/5">
            <SiteImage sizes="160px" src={logo} alt={logoAlt} className="h-8 w-auto sm:h-10" />
          </span>
          <p className="mt-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-emerald">
            <span className="h-px w-10" style={{ backgroundColor: "var(--brand)" }} />
            {eyebrow}
          </p>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: EASE_OUT }}
          className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[1.06] sm:text-6xl lg:text-7xl"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: EASE_OUT }}
          className="mt-6 max-w-2xl text-base text-muted-foreground sm:text-xl"
        >
          {subtitle}
        </motion.p>
        {children && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: EASE_OUT }}
            className="mt-8 flex flex-wrap gap-3"
          >
            {children}
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}

/** Full-width band with the site's standard content width. */
export function Band({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={className}>
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">{children}</div>
    </section>
  );
}

// The two logos are dark artwork, so each sits on a white card in its own brand colours.
const UNION_STYLE = {
  thinda: { accent: "#c01028", ink: "#1c1c1e", to: "/projects" },
  thinko: { accent: "#e8721c", ink: "#285048", to: "/solutions" },
} as const;

function UnionCard({ brand, current }: { brand: Brand; current?: Brand }) {
  const { language } = useI18n();
  const style = UNION_STYLE[brand];
  const copy = UNION[brand];
  const here = current === brand;
  return (
    <motion.div
      initial={{ opacity: 0, x: brand === "thinda" ? -48 : 48 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: EASE_OUT }}
      className="h-full"
    >
      <Link
        href={style.to}
        aria-current={here ? "page" : undefined}
        className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-white p-6 shadow-lg ring-1 ring-black/10 transition duration-300 hover:-translate-y-1 hover:shadow-2xl sm:p-7"
        style={{ color: style.ink }}
      >
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1.5"
          style={{ backgroundColor: style.accent }}
        />
        {here && (
          <span
            className="absolute right-4 top-5 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white"
            style={{ backgroundColor: style.accent }}
          >
            {pick(UNION.youAreHere, language)}
          </span>
        )}
        <SiteImage
          sizes="160px"
          src={BRAND_LOGOS[brand]}
          alt={brand === "thinda" ? "Thinda" : "Thinko Green Energy Technology"}
          className="h-9 w-auto self-start object-contain sm:h-10"
        />
        <p
          className="mt-5 text-xs font-semibold uppercase tracking-[0.2em]"
          style={{ color: style.accent }}
        >
          {pick(copy.role, language)}
        </p>
        <p className="mt-2 flex-1 text-sm leading-6 opacity-80">{pick(copy.text, language)}</p>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold">
          {pick(copy.link, language)}
          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </span>
      </Link>
    </motion.div>
  );
}

function UnionSign({ children, delay }: { children: ReactNode; delay: number }) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.3, rotate: -90 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.6, delay, ease: EASE_OUT }}
      className="mx-auto grid h-11 w-11 shrink-0 place-items-center rounded-full border border-border bg-card text-foreground shadow-md"
    >
      {children}
    </motion.div>
  );
}

/**
 * Explains the group in one glance: Thinda + Thinko = Mashariki Life.
 * Pass `current` on a brand page to mark which of the two the visitor is reading.
 */
export function BrandUnion({ current }: { current?: Brand }) {
  const { language } = useI18n();
  return (
    <div className="overflow-x-clip">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, ease: EASE_OUT }}
        className="mx-auto max-w-3xl text-center"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald">
          {pick(UNION.eyebrow, language)}
        </p>
        <h2 className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
          {pick(UNION.title, language)}
        </h2>
        <p className="mt-4 text-base text-muted-foreground sm:text-lg">
          {pick(UNION.intro, language)}
        </p>
      </motion.div>

      <div className="mt-10 grid items-center gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
        <UnionCard brand="thinda" current={current} />
        <UnionSign delay={0.35}>
          <Plus className="h-5 w-5" />
        </UnionSign>
        <UnionCard brand="thinko" current={current} />
        <UnionSign delay={0.55}>
          <Equal className="h-5 w-5" />
        </UnionSign>
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.7, ease: EASE_OUT }}
          className="h-full"
        >
          <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-lg sm:p-7">
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1.5"
              style={{ backgroundImage: "linear-gradient(90deg, #c01028, #e8721c, #285048)" }}
            />
            <div className="flex items-center gap-3">
              <SiteImage
                sizes="48px"
                src={BRAND_LOGOS.mashariki}
                alt=""
                className="h-11 w-11 rounded-full object-contain"
              />
              <span className="font-display text-2xl font-semibold">Mashariki Life</span>
            </div>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-emerald">
              {pick(UNION.group.role, language)}
            </p>
            <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">
              {pick(UNION.group.text, language)}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
