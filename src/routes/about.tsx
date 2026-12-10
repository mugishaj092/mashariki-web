import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { IMG } from "@/lib/images";
import { PageHero } from "@/components/site/PageHero";
import { Section, SectionHeader } from "@/components/site/Section";
import { FadeUp } from "@/components/site/Motion";
import { useI18n } from "@/lib/i18n/i18n";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    seo({
      title: "About Mashariki Life — Green Energy, Landscape Lighting & Quality Home",
      description:
        "Mashariki Life is a comprehensive green industry service provider rooted in Rwanda and serving the eight countries of East Africa, formed by Thinda and Thinko.",
      path: "/about",
    }),
  component: About,
});

function About() {
  const { t } = useI18n();

  const coreSegments = [
    {
      title: t("about.segments.greenEnergy"),
      desc: t("about.segments.greenEnergyDesc"),
      image: IMG.batteryStorage,
    },
    {
      title: t("about.segments.landscapeLighting"),
      desc: t("about.segments.landscapeLightingDesc"),
      image: IMG.landscapePlaza,
    },
    {
      title: t("about.segments.premiumHome"),
      desc: t("about.segments.premiumHomeDesc"),
      image: IMG.indoorLamps,
    },
  ];

  const thindaServices = [
    t("about.thinda.services.0"),
    t("about.thinda.services.1"),
    t("about.thinda.services.2"),
    t("about.thinda.services.3"),
    t("about.thinda.services.4"),
    t("about.thinda.services.5"),
  ];

  const thinkoProducts = [
    t("about.thinko.products.0"),
    t("about.thinko.products.1"),
    t("about.thinko.products.2"),
    t("about.thinko.products.3"),
    t("about.thinko.products.4"),
    t("about.thinko.products.5"),
  ];

  return (
    <>
      <PageHero
        eyebrow={t("about.eyebrow")}
        title={t("about.title")}
        subtitle={t("about.subtitle")}
        image="/life.png"
      />

      {/* MAIN COMPANY PROFILE */}
      <Section>
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <FadeUp>
            <img
              src="/life.png"
              alt="Mashariki Life logo"
              className="rounded-3xl border border-border/60 shadow-elegant"
            />
          </FadeUp>
          <FadeUp>
            <SectionHeader
              eyebrow={t("about.profileEyebrow")}
              title={t("about.profileTitle")}
              subtitle={t("about.profileSubtitle")}
            />
            <div className="mt-6 space-y-4 text-sm leading-7 text-muted-foreground">
              <p>{t("about.profileIntro")}</p>
              <p>
                <strong className="text-foreground">{t("about.allianceLabel")}</strong>{" "}
                {t("about.allianceDesc")}
              </p>
              <p>{t("about.processDesc")}</p>
              <p>
                <strong className="text-foreground">{t("about.coreSegmentsLabel")}</strong>{" "}
                {t("about.coreSegmentsDesc")}
              </p>
              <p>{t("about.visionStatement")}</p>
            </div>
          </FadeUp>
        </div>
      </Section>

      {/* CORE SEGMENTS GRID */}
      <Section className="bg-secondary/60">
        <SectionHeader
          eyebrow={t("about.segmentsEyebrow")}
          title={t("about.segmentsTitle")}
          subtitle={t("about.segmentsSubtitle")}
          align="center"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {coreSegments.map((seg, i) => (
            <FadeUp key={seg.title} delay={i * 0.1}>
              <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/60 backdrop-blur-sm">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={seg.image}
                    alt={seg.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-display text-xl font-semibold text-white">{seg.title}</h3>
                  <p className="mt-2 text-sm text-white/80">{seg.desc}</p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </Section>

      {/* THINDA SECTION */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <FadeUp>
            <div className="rounded-3xl border border-border/60 bg-card p-8">
              <p className="text-xs uppercase tracking-[0.2em] text-emerald">Thinda</p>
              <h2 className="mt-3 font-display text-4xl font-semibold">
                {t("about.thinda.title")}
              </h2>
              <p className="mt-4 text-base text-muted-foreground">
                {t("about.thinda.description")}
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3">
                {thindaServices.map((s) => (
                  <div
                    key={s}
                    className="flex items-center gap-2 rounded-xl border border-border/60 bg-background px-3 py-2 text-sm"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
                    {s}
                  </div>
                ))}
              </div>
              <div className="mt-6 space-y-3 text-sm text-muted-foreground">
                <p>
                  <strong className="text-foreground">{t("about.thinda.valueLabel")}</strong>{" "}
                  {t("about.thinda.valueDesc")}
                </p>
                <p>
                  <strong className="text-foreground">{t("about.thinda.scopeLabel")}</strong>{" "}
                  {t("about.thinda.scopeDesc")}
                </p>
              </div>
            </div>
          </FadeUp>
          <FadeUp>
            <div className="grid grid-cols-2 gap-3">
              {[
                { src: IMG.waterfrontPavilion, alt: "Landscape-lit waterfront pavilion at night" },
                {
                  src: IMG.landscapePlaza,
                  alt: "Historic plaza with immersive projection lighting",
                },
                {
                  src: IMG.concertStage,
                  alt: "Large outdoor concert stage with LED wall animations",
                },
                {
                  src: IMG.urbanNightWaterfront,
                  alt: "Waterfront skyline illuminated at night",
                },
                {
                  src: IMG.stationHallLighting,
                  alt: "Grand transit station hall with linear functional lighting",
                },
              ].map((img, i) => (
                <div
                  key={img.alt}
                  className={`overflow-hidden rounded-2xl border border-border/60 ${i === 4 ? "col-span-2" : ""}`}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className={`h-full w-full object-cover transition duration-500 hover:scale-105 ${i === 4 ? "aspect-[2/1]" : "aspect-square"}`}
                  />
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </Section>

      {/* THINKO SECTION */}
      <Section className="bg-secondary/60">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <FadeUp>
            <div className="grid grid-cols-2 gap-3">
              {[
                {
                  src: IMG.solarHomeDiagram,
                  alt: "Diagram of a residential solar PV system",
                },
                {
                  src: IMG.evChargers,
                  alt: "Line-up of DC fast EV charging stations",
                },
                {
                  src: IMG.batteryStorage,
                  alt: "Container battery storage next to a utility solar field",
                },
              ].map((img) => (
                <div key={img.alt} className="overflow-hidden rounded-2xl border border-border/60">
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </FadeUp>
          <FadeUp>
            <div className="rounded-3xl border border-border/60 bg-card p-8">
              <p className="text-xs uppercase tracking-[0.2em] text-emerald">Thinko</p>
              <h2 className="mt-3 font-display text-4xl font-semibold">
                {t("about.thinko.title")}
              </h2>
              <p className="mt-4 text-base text-muted-foreground">
                {t("about.thinko.description")}
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3">
                {thinkoProducts.map((p) => (
                  <div
                    key={p}
                    className="flex items-center gap-2 rounded-xl border border-border/60 bg-background px-3 py-2 text-sm"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
                    {p}
                  </div>
                ))}
              </div>
              <div className="mt-6 space-y-3 text-sm text-muted-foreground">
                <p>
                  <strong className="text-foreground">{t("about.thinko.valueLabel")}</strong>{" "}
                  {t("about.thinko.valueDesc")}
                </p>
                <p>
                  <strong className="text-foreground">{t("about.thinko.ecosystemLabel")}</strong>{" "}
                  {t("about.thinko.ecosystemDesc")}
                </p>
              </div>
            </div>
          </FadeUp>
        </div>
      </Section>

      {/* CLOSING CTA */}
      <Section>
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/50 backdrop-blur-sm gradient-emerald p-10 text-primary-foreground sm:p-16">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold/30 blur-3xl" />
          <div className="absolute -left-20 -bottom-20 h-72 w-72 rounded-full bg-emerald-deep/30 blur-3xl" />
          <div className="relative max-w-2xl text-center">
            <p className="text-xs uppercase tracking-[0.2em] text-primary-foreground/70">
              {t("about.cta.prefix")}
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-tight sm:text-5xl">
              {t("about.cta.title")}
            </h2>
            <p className="mt-4 text-primary-foreground/80">{t("about.cta.description")}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-gold-foreground shadow-elegant transition hover:opacity-90"
              >
                {t("about.cta.contactBtn")} <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/solutions"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
              >
                {t("about.cta.exploreBtn")} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
