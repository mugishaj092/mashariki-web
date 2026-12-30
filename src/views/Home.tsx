"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { GALLERY } from "@/lib/images";
import { PARTNERS } from "@/lib/content";
import { getPartners } from "@/lib/api";
import { Hero } from "@/components/site/Hero";
import { Section, SectionHeader } from "@/components/site/Section";
import { Counter } from "@/components/site/Counter";
import { CtaLink } from "@/components/site/Button";
import { Gallery } from "@/components/site/Gallery";
import { ScrollVideo } from "@/components/site/ScrollVideo";
import { HowWeAreBuilt } from "@/components/site/HowWeAreBuilt";
import { GreenEnergy } from "@/components/site/GreenEnergy";
import { Sectors } from "@/components/site/Sectors";
import { LedDisplaysSection } from "@/components/site/led/LedDisplaysSection";
import { Reveal } from "@/components/site/motion/Reveal";
import { useI18n } from "@/lib/i18n/i18n";
import { ProductsServices } from "@/components/site/home/ProductsServices";
import { ShowroomFloors } from "@/components/site/home/ShowroomFloors";

export function Index() {
  const { t } = useI18n();
  const [partners, setPartners] = useState(PARTNERS);
  useEffect(() => {
    getPartners().then(setPartners);
  }, []);

  return (
    <>
      <Hero />

      {/* LED DISPLAYS: the main business, rent or buy */}
      <LedDisplaysSection />

      {/* TEN PRODUCT AND SERVICE LINES */}
      <ProductsServices />

      {/* HOW THE GROUP IS BUILT: THINDA + THINKO = MASHARIKI LIFE */}
      <HowWeAreBuilt />

      {/* THREE CORE BUSINESS SECTORS: editorial index */}
      <Sectors />

      {/* GREEN ENERGY: four solutions as photo cards */}
      <GreenEnergy />

      <Section className="pt-10 sm:pt-14">
        <div className="space-y-10">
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

      {/* SHOWROOM */}
      <ShowroomFloors />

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
