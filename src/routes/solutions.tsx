import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BatteryCharging,
  Car,
  Check,
  Factory,
  HardHat,
  Home,
  Lightbulb,
  MapPin,
  Sun,
} from "lucide-react";
import { Band, BrandHero, BrandUnion, ParallaxImage } from "@/components/site/Brand";
import { SectionHeader } from "@/components/site/Section";
import { Counter } from "@/components/site/Counter";
import { Reveal } from "@/components/site/motion/Reveal";
import { BRAND_LOGOS, THINKO, pick, type EnergyCase } from "@/lib/brand-pages";
import { EASE_OUT, staggerContainer, staggerItem } from "@/lib/motion";
import { useI18n } from "@/lib/i18n/i18n";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/solutions")({
  head: () =>
    seo({
      title: "Thinko Green Energy — Solar, Energy Storage & EV Charging in Rwanda | Mashariki Life",
      description:
        "Thinko Green Energy Technology (新科绿能), part of Mashariki Life, provides solar PV, energy storage and EV charging solutions for homes and businesses in Rwanda, with completed projects in Kenya and Zambia.",
      path: "/solutions",
      image: "/images/green-energy-solar.jpg",
    }),
  component: Solutions,
});

const LINE_ICONS = [BatteryCharging, Home, Lightbulb, Factory, Car, HardHat];

function CaseCard({ item, index }: { item: EnergyCase; index: number }) {
  const { language } = useI18n();
  const [active, setActive] = useState(0);
  const name = pick(item.name, language);
  const labels = THINKO.caseLabels;

  return (
    <Reveal direction={index % 2 === 0 ? "left" : "right"} distance={48} className="h-full">
      <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-xl">
        <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={item.images[active]}
              src={item.images[active]}
              alt={`${name} (${active + 1}/${item.images.length})`}
              loading="lazy"
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </AnimatePresence>
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/80 to-transparent p-4 pt-12">
            <p className="inline-flex items-center gap-1.5 text-sm font-medium text-white">
              <MapPin className="h-4 w-4 text-[#f08a2c]" />
              {pick(item.place, language)}
            </p>
            {item.images.length > 1 && (
              <div className="flex gap-1.5">
                {item.images.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`${name} ${i + 1}/${item.images.length}`}
                    aria-pressed={i === active}
                    className={`h-9 w-12 overflow-hidden rounded-lg border-2 transition ${
                      i === active
                        ? "border-[#f08a2c]"
                        : "border-white/40 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <h3 className="font-display text-xl font-semibold leading-tight sm:text-2xl">{name}</h3>

          <div
            className="mt-4 rounded-2xl p-4"
            style={{ backgroundColor: "var(--brand-soft)" }}
          >
            <p className="font-display text-2xl font-bold text-gold sm:text-3xl">
              {pick(item.highlight.value, language)}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {pick(item.highlight.label, language)}
            </p>
          </div>

          <h4 className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-emerald">
            {pick(labels.background, language)}
          </h4>
          <ul className="mt-2 space-y-1.5 text-sm leading-6 text-muted-foreground">
            {item.background.map((line) => (
              <li key={line.en}>{pick(line, language)}</li>
            ))}
          </ul>

          <h4 className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-emerald">
            {pick(labels.system, language)}
          </h4>
          <p className="mt-2 flex items-start gap-2 text-sm font-medium leading-6">
            <Sun className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
            {pick(item.system, language)}
          </p>

          <h4 className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-emerald">
            {pick(labels.benefits, language)}
          </h4>
          <ul className="mt-2 space-y-2 text-sm leading-6">
            {item.benefits.map((line) => (
              <li key={line.en} className="flex items-start gap-2">
                <Check className="mt-1 h-4 w-4 shrink-0 text-emerald" />
                <span>{pick(line, language)}</span>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </Reveal>
  );
}

function Solutions() {
  const { language } = useI18n();

  return (
    <div className="brand-thinko overflow-x-clip">
      <BrandHero
        logo={BRAND_LOGOS.thinko}
        logoAlt="Thinko Green Energy Technology"
        eyebrow={pick(THINKO.hero.eyebrow, language)}
        title={pick(THINKO.hero.title, language)}
        subtitle={pick(THINKO.hero.subtitle, language)}
        image={THINKO.hero.image}
      >
        <a
          href="#solutions"
          className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-gold-foreground shadow-lg transition hover:-translate-y-0.5 hover:brightness-110"
        >
          {pick(THINKO.hero.viewSolutions, language)} <ArrowRight className="h-4 w-4" />
        </a>
        <a
          href="#projects-done"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-6 py-3 text-sm font-semibold backdrop-blur transition hover:-translate-y-0.5 hover:border-[var(--brand)]"
        >
          {pick(THINKO.hero.viewProjects, language)}
        </a>
      </BrandHero>

      {/* How Thinko fits in the group */}
      <Band>
        <BrandUnion current="thinko" />
      </Band>

      {/* About Thinko */}
      <Band className="border-y border-border bg-card">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <Reveal direction="left" distance={48}>
            <SectionHeader
              eyebrow={pick(THINKO.about.eyebrow, language)}
              title={pick(THINKO.about.title, language)}
            />
            <div className="mt-6 space-y-4 text-sm leading-7 text-muted-foreground sm:text-base">
              {THINKO.about.paragraphs.map((p) => (
                <p key={p.en}>{pick(p, language)}</p>
              ))}
            </div>
          </Reveal>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald">
              {pick(THINKO.linesTitle, language)}
            </h3>
            <motion.ul
              variants={staggerContainer(0.08)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="mt-4 grid gap-3 sm:grid-cols-2"
            >
              {THINKO.lines.map((line, i) => {
                const Icon = LINE_ICONS[i] ?? Sun;
                return (
                  <motion.li
                    key={line.en}
                    variants={staggerItem(24)}
                    whileHover={{ y: -4 }}
                    className="flex items-center gap-3 rounded-2xl border border-border bg-background p-4 text-sm font-medium"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gold text-gold-foreground">
                      <Icon className="h-4 w-4" />
                    </span>
                    {pick(line, language)}
                  </motion.li>
                );
              })}
            </motion.ul>
          </div>
        </div>
      </Band>

      {/* The three solutions */}
      <Band id="solutions">
        <Reveal>
          <SectionHeader
            eyebrow={pick(THINKO.solutionsHeader.eyebrow, language)}
            title={pick(THINKO.solutionsHeader.title, language)}
            subtitle={pick(THINKO.solutionsHeader.subtitle, language)}
          />
        </Reveal>
        <div className="mt-14 space-y-20 sm:space-y-28">
          {THINKO.solutions.map((solution, i) => {
            const flipped = i % 2 === 1;
            const name = pick(solution.name, language);
            return (
              <article
                key={solution.id}
                className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
              >
                <Reveal
                  direction={flipped ? "right" : "left"}
                  distance={56}
                  scale={0.96}
                  className={`lg:col-span-7 ${flipped ? "lg:order-2" : ""}`}
                >
                  {/* The diagrams are drawn on white, so they stay on a white card. */}
                  <div className="overflow-hidden rounded-3xl border border-border bg-white p-3 shadow-xl sm:p-5">
                    <img src={solution.image} alt={name} loading="lazy" className="w-full" />
                  </div>
                </Reveal>
                <Reveal
                  direction={flipped ? "left" : "right"}
                  distance={40}
                  delay={0.1}
                  className={`lg:col-span-5 ${flipped ? "lg:order-1" : ""}`}
                >
                  <p className="inline-flex items-center gap-2 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-gold-foreground">
                    {String(i + 1).padStart(2, "0")} · {pick(solution.forWho, language)}
                  </p>
                  <h3 className="mt-4 font-display text-2xl font-semibold leading-tight sm:text-3xl">
                    {name}
                  </h3>
                  <div className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground sm:text-base">
                    {solution.paragraphs.map((p) => (
                      <p key={p.en}>{pick(p, language)}</p>
                    ))}
                  </div>
                  {solution.points.length > 0 && (
                    <ul className="mt-5 space-y-2 text-sm font-medium">
                      {solution.points.map((point) => (
                        <li key={point.en} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                          {pick(point, language)}
                        </li>
                      ))}
                    </ul>
                  )}
                  {solution.id === "pvsc" && (
                    <>
                      <div className="mt-6 grid grid-cols-3 gap-3">
                        {THINKO.figures.map((figure) => (
                          <div
                            key={figure.label.en}
                            className="rounded-2xl border border-border bg-card p-3 text-center sm:p-4"
                          >
                            <p className="font-display text-2xl font-bold text-gold sm:text-4xl">
                              <Counter to={figure.value} suffix={figure.suffix} />
                            </p>
                            <p className="mt-1 text-[11px] leading-4 text-muted-foreground sm:text-xs">
                              {pick(figure.label, language)}
                            </p>
                          </div>
                        ))}
                      </div>
                      <p className="mt-3 text-xs text-muted-foreground">
                        {pick(THINKO.figuresNote, language)}
                      </p>
                    </>
                  )}
                </Reveal>
              </article>
            );
          })}
        </div>
      </Band>

      {/* Projects done */}
      <Band id="projects-done" className="border-y border-border bg-card/60">
        <Reveal>
          <SectionHeader
            eyebrow={pick(THINKO.casesHeader.eyebrow, language)}
            title={pick(THINKO.casesHeader.title, language)}
            subtitle={pick(THINKO.casesHeader.subtitle, language)}
          />
        </Reveal>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {THINKO.cases.map((item, i) => (
            <CaseCard key={item.id} item={item} index={i} />
          ))}
        </div>

        {/* Planned project */}
        <Reveal distance={48} className="mt-10">
          <article className="grid overflow-hidden rounded-3xl border border-border bg-card shadow-xl lg:grid-cols-2">
            <ParallaxImage
              src={THINKO.planned.images[0]}
              alt={pick(THINKO.planned.name, language)}
              className="aspect-[16/10] lg:aspect-auto lg:h-full"
              strength={5}
            />
            <div className="p-6 sm:p-9">
              <p className="inline-block rounded-full bg-gold px-3 py-1 text-xs font-semibold text-gold-foreground">
                {pick(THINKO.planned.tag, language)}
              </p>
              <h3 className="mt-4 font-display text-2xl font-semibold leading-tight sm:text-3xl">
                {pick(THINKO.planned.name, language)}
              </h3>
              <p className="mt-2 text-sm font-medium text-emerald">
                {pick(THINKO.planned.scope, language)}
              </p>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                {pick(THINKO.planned.description, language)}
              </p>
              <img
                src={THINKO.planned.images[1]}
                alt=""
                loading="lazy"
                className="mt-5 w-full rounded-2xl border border-border"
              />
            </div>
          </article>
        </Reveal>
      </Band>

      {/* Charging and mobility */}
      <Band>
        <div className="grid gap-10 lg:grid-cols-5 lg:items-start">
          <Reveal direction="left" distance={48} className="lg:col-span-2">
            <SectionHeader
              eyebrow={pick(THINKO.mobility.eyebrow, language)}
              title={pick(THINKO.mobility.title, language)}
            />
            <p className="mt-5 text-sm leading-7 text-muted-foreground sm:text-base">
              {pick(THINKO.mobility.text, language)}
            </p>
          </Reveal>
          <motion.ul
            variants={staggerContainer(0.04)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="flex flex-wrap gap-2.5 lg:col-span-3"
          >
            {THINKO.mobility.items.map((item) => (
              <motion.li
                key={item.en}
                variants={staggerItem(18, 0.45)}
                whileHover={{ scale: 1.05 }}
                className="rounded-full border border-border bg-card px-4 py-2.5 text-sm font-medium"
              >
                <span
                  aria-hidden="true"
                  className="mr-2 inline-block h-2 w-2 rounded-full bg-gold align-middle"
                />
                {pick(item, language)}
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </Band>

      {/* Closing call to action */}
      <Band>
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: EASE_OUT }}
          className="relative overflow-hidden rounded-3xl bg-[#173a32] p-8 text-white ring-1 ring-white/10 sm:p-14"
        >
          <motion.span
            aria-hidden="true"
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute -right-20 -top-20 h-72 w-72 rounded-full border-[28px] border-dashed border-[#f08a2c]/40"
          />
          <div className="relative max-w-2xl">
            <h2 className="font-display text-3xl font-semibold leading-tight sm:text-5xl">
              {pick(THINKO.cta.title, language)}
            </h2>
            <p className="mt-4 text-white/80">{pick(THINKO.cta.text, language)}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#f08a2c] px-6 py-3 text-sm font-semibold text-[#1a1206] transition hover:-translate-y-0.5 hover:brightness-110"
              >
                {pick(THINKO.cta.primary, language)} <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10"
              >
                {pick(THINKO.cta.secondary, language)}
              </Link>
            </div>
          </div>
        </motion.div>
      </Band>
    </div>
  );
}
