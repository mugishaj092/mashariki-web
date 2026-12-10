import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Cpu,
  Hammer,
  Leaf,
  Lightbulb,
  MapPin,
  MonitorPlay,
  Zap,
} from "lucide-react";
import { Band, BrandHero, BrandUnion, ParallaxImage } from "@/components/site/Brand";
import { SectionHeader } from "@/components/site/Section";
import { Gallery } from "@/components/site/Gallery";
import { Reveal } from "@/components/site/motion/Reveal";
import { BRAND_LOGOS, THINDA, pick, type LightingProject } from "@/lib/brand-pages";
import { EASE_OUT, staggerContainer, staggerItem } from "@/lib/motion";
import { useI18n } from "@/lib/i18n/i18n";
import { seo } from "@/lib/seo";
import { THINDA_PRODUCTS } from "@/lib/thinda-products";

export const Route = createFileRoute("/projects")({
  head: () =>
    seo({
      title: "Thinda — Landscape Lighting in Rwanda | Mashariki Life",
      description:
        "Thinda (Thinda Co., Ltd), part of Mashariki Life, is a landscape lighting company in Rwanda: urban nightscape, road and architectural lighting design, supply, construction and maintenance, with completed landmark projects.",
      path: "/projects",
      image: "/images/urban-night-waterfront.jpg",
    }),
  validateSearch: zodValidator(z.object({ q: fallback(z.string(), "").default("") })),
  component: Projects,
});

const SERVICE_ICONS = [Lightbulb, MonitorPlay, Cpu, Leaf, Zap, Hammer];

function ProjectRow({ project, index }: { project: LightingProject; index: number }) {
  const { language } = useI18n();
  const [active, setActive] = useState(0);
  const flipped = index % 2 === 1;
  const name = pick(project.name, language);

  return (
    <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
      <Reveal
        direction={flipped ? "right" : "left"}
        distance={56}
        className={`lg:col-span-7 ${flipped ? "lg:order-2" : ""}`}
      >
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-2xl">
          <div className="relative aspect-[16/10]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={project.images[active]}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="absolute inset-0"
              >
                <ParallaxImage
                  src={project.images[active]}
                  alt={`${name} (${active + 1}/${project.images.length})`}
                  className="h-full w-full"
                  strength={5}
                />
              </motion.div>
            </AnimatePresence>
            <span
              aria-hidden="true"
              className="absolute left-0 top-0 h-full w-1.5"
              style={{ backgroundColor: "var(--brand)" }}
            />
          </div>
          {project.images.length > 1 && (
            <div className="flex gap-2 p-3">
              {project.images.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`${name} ${i + 1}/${project.images.length}`}
                  aria-pressed={i === active}
                  className={`h-14 w-20 overflow-hidden rounded-xl border-2 transition ${
                    i === active
                      ? "border-[var(--brand)] opacity-100"
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
      </Reveal>

      <Reveal
        direction={flipped ? "left" : "right"}
        distance={40}
        delay={0.1}
        className={`lg:col-span-5 ${flipped ? "lg:order-1" : ""}`}
      >
        <p
          aria-hidden="true"
          className="font-display text-6xl font-bold leading-none sm:text-7xl"
          style={{ color: "var(--brand)", opacity: 0.9 }}
        >
          {String(index + 1).padStart(2, "0")}
        </p>
        <h3 className="mt-4 font-display text-2xl font-semibold leading-tight sm:text-3xl">
          {name}
        </h3>
        <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
          <MapPin className="h-4 w-4" style={{ color: "var(--brand)" }} />
          {pick(project.place, language)}
        </p>
        <p
          className="mt-4 inline-block rounded-full px-3 py-1.5 text-xs font-semibold"
          style={{ backgroundColor: "var(--brand-soft)", color: "var(--emerald)" }}
        >
          {pick(project.service, language)}
        </p>
        <p className="mt-5 text-sm leading-7 text-muted-foreground sm:text-base">
          {pick(project.description, language)}
        </p>
      </Reveal>
    </article>
  );
}

function PhotoGrid({
  eyebrow,
  title,
  items,
  columns,
}: {
  eyebrow: string;
  title: string;
  items: { name: { en: string; zh: string }; image: string }[];
  columns: string;
}) {
  const { language } = useI18n();
  return (
    <>
      <Reveal>
        <SectionHeader eyebrow={eyebrow} title={title} />
      </Reveal>
      <motion.ul
        variants={staggerContainer(0.07)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className={`mt-10 grid grid-cols-2 gap-3 sm:gap-4 ${columns}`}
      >
        {items.map((item) => {
          const name = pick(item.name, language);
          return (
            <motion.li
              key={item.image}
              variants={staggerItem(28)}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card"
            >
              <div className="aspect-[3/2] overflow-hidden">
                <img
                  src={item.image}
                  alt={name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <p className="absolute inset-x-0 bottom-0 p-3 text-xs font-semibold leading-snug text-white sm:p-4 sm:text-sm">
                {name}
              </p>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 transition duration-500 group-hover:scale-x-100"
                style={{ backgroundColor: "var(--brand)" }}
              />
            </motion.li>
          );
        })}
      </motion.ul>
    </>
  );
}

function Projects() {
  const { language } = useI18n();
  const { q } = Route.useSearch();

  // A search from the header lands here with ?q=...; take the visitor to the results.
  useEffect(() => {
    if (!q) return;
    const timer = window.setTimeout(() => {
      document.getElementById("gallery")?.scrollIntoView({ block: "start" });
    }, 300);
    return () => window.clearTimeout(timer);
  }, [q]);

  return (
    <div className="brand-thinda overflow-x-clip">
      <BrandHero
        logo={BRAND_LOGOS.thinda}
        logoAlt="Thinda"
        eyebrow={pick(THINDA.hero.eyebrow, language)}
        title={pick(THINDA.hero.title, language)}
        subtitle={pick(THINDA.hero.subtitle, language)}
        image={THINDA.hero.image}
      >
        <a
          href="#projects-done"
          className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:brightness-110"
          style={{ backgroundColor: "var(--primary)" }}
        >
          {pick(THINDA.hero.viewProjects, language)} <ArrowRight className="h-4 w-4" />
        </a>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-6 py-3 text-sm font-semibold backdrop-blur transition hover:-translate-y-0.5 hover:border-[var(--brand)]"
        >
          {pick(THINDA.hero.contact, language)}
        </Link>
      </BrandHero>

      {/* How Thinda fits in the group */}
      <Band>
        <BrandUnion current="thinda" />
      </Band>

      {/* About Thinda */}
      <Band className="border-y border-border bg-card">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal direction="left" distance={48}>
            <SectionHeader
              eyebrow={pick(THINDA.about.eyebrow, language)}
              title={pick(THINDA.about.title, language)}
            />
            <div className="mt-6 space-y-4 text-sm leading-7 text-muted-foreground sm:text-base">
              {THINDA.about.paragraphs.map((p) => (
                <p key={p.en}>{pick(p, language)}</p>
              ))}
            </div>
            <h3 className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-emerald">
              {pick(THINDA.scopeTitle, language)}
            </h3>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {THINDA.scope.map((item) => (
                <li key={item.en} className="flex items-start gap-2.5 text-sm">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-sm"
                    style={{ backgroundColor: "var(--brand)" }}
                  />
                  {pick(item, language)}
                </li>
              ))}
            </ul>
          </Reveal>

          <div>
            <Reveal direction="right" distance={48} scale={0.96}>
              <ParallaxImage
                src={THINDA.about.image}
                alt={pick(THINDA.about.title, language)}
                className="aspect-[16/7] rounded-3xl border border-border"
                strength={6}
              />
            </Reveal>
            <h3 className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-emerald">
              {pick(THINDA.servicesTitle, language)}
            </h3>
            <motion.ul
              variants={staggerContainer(0.07)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="mt-4 grid grid-cols-2 gap-3"
            >
              {THINDA.services.map((service, i) => {
                const Icon = SERVICE_ICONS[i] ?? Building2;
                return (
                  <motion.li
                    key={service.en}
                    variants={staggerItem(20)}
                    whileHover={{ y: -4 }}
                    className="flex items-center gap-3 rounded-2xl border border-border bg-background p-3 text-sm font-medium sm:p-4"
                  >
                    <span
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-white"
                      style={{ backgroundColor: "var(--primary)" }}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    {pick(service, language)}
                  </motion.li>
                );
              })}
            </motion.ul>
          </div>
        </div>
      </Band>

      {/* Products we supply */}
      <Band>
        <Reveal>
          <SectionHeader
            eyebrow={pick(THINDA.productsHeader.eyebrow, language)}
            title={pick(THINDA.productsHeader.title, language)}
            subtitle={pick(THINDA.productsHeader.subtitle, language)}
          />
        </Reveal>
        <motion.ul
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {THINDA_PRODUCTS.map((item) => {
            const name = (language === "zh" ? item.nameZh : item.name).replace(/^Thinda\s*/, "");
            return (
              <motion.li key={item.id} variants={staggerItem(28)}>
                <Link
                  to="/products/$productId"
                  params={{ productId: item.id }}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition hover:-translate-y-1 hover:border-[var(--brand)]"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-white">
                    <img
                      src={item.image}
                      alt={name}
                      loading="lazy"
                      className="h-full w-full object-contain p-3 transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-lg font-semibold">{name}</h3>
                    <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">
                      {language === "zh" ? item.taglineZh : item.tagline}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald">
                      {pick(THINDA.productsHeader.view, language)}
                      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </motion.li>
            );
          })}
        </motion.ul>
        <Link
          to="/products"
          className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-emerald hover:underline"
        >
          {pick(THINDA.productsHeader.all, language)} <ArrowRight className="h-4 w-4" />
        </Link>
      </Band>

      {/* Projects done */}
      <Band id="projects-done">
        <Reveal>
          <SectionHeader
            eyebrow={pick(THINDA.projectsHeader.eyebrow, language)}
            title={pick(THINDA.projectsHeader.title, language)}
            subtitle={pick(THINDA.projectsHeader.subtitle, language)}
          />
        </Reveal>
        <div className="mt-14 space-y-20 sm:space-y-28">
          {THINDA.projects.map((project, i) => (
            <ProjectRow key={project.id} project={project} index={i} />
          ))}
        </div>
      </Band>

      {/* Sports venues */}
      <Band className="border-y border-border bg-card">
        <PhotoGrid
          eyebrow={pick(THINDA.sports.eyebrow, language)}
          title={pick(THINDA.sports.title, language)}
          items={THINDA.sports.items}
          columns="lg:grid-cols-4"
        />
      </Band>

      {/* Street lamps */}
      <Band>
        <PhotoGrid
          eyebrow={pick(THINDA.streets.eyebrow, language)}
          title={pick(THINDA.streets.title, language)}
          items={THINDA.streets.items}
          columns="lg:grid-cols-3"
        />
      </Band>

      {/* Product and photo gallery (also shows header search results) */}
      <Band id="gallery" className="border-t border-border bg-card">
        <Reveal>
          <SectionHeader
            eyebrow={pick(THINDA.gallery.eyebrow, language)}
            title={pick(THINDA.gallery.title, language)}
            subtitle={pick(THINDA.gallery.subtitle, language)}
          />
        </Reveal>
        <div className="mt-10">
          <Gallery query={q} />
        </div>
      </Band>

      {/* Closing call to action */}
      <Band>
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: EASE_OUT }}
          className="relative overflow-hidden rounded-3xl bg-[#0a0a0b] p-8 text-white ring-1 ring-white/10 sm:p-14"
        >
          <span
            aria-hidden="true"
            className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#e0213d]/40 blur-3xl"
          />
          <span aria-hidden="true" className="absolute inset-y-0 left-0 w-2 bg-[#e0213d]" />
          <div className="relative max-w-2xl">
            <h2 className="font-display text-3xl font-semibold leading-tight sm:text-5xl">
              {pick(THINDA.cta.title, language)}
            </h2>
            <p className="mt-4 text-white/75">{pick(THINDA.cta.text, language)}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#e0213d] px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:brightness-110"
              >
                {pick(THINDA.cta.primary, language)} <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/solutions"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10"
              >
                {pick(THINDA.cta.secondary, language)}
              </Link>
            </div>
          </div>
        </motion.div>
      </Band>
    </div>
  );
}
