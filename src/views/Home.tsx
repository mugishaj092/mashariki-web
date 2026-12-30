"use client";

import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/site/Hero";
import { CtaLink } from "@/components/site/Button";
import { ScrollVideo } from "@/components/site/ScrollVideo";
import { HowWeAreBuilt } from "@/components/site/HowWeAreBuilt";
import { GreenEnergy } from "@/components/site/GreenEnergy";
import { Sectors } from "@/components/site/Sectors";
import { LedDisplaysSection } from "@/components/site/led/LedDisplaysSection";
import { Reveal } from "@/components/site/motion/Reveal";
import { useI18n } from "@/lib/i18n/i18n";
import { ProductsServices } from "@/components/site/home/ProductsServices";
import { AuthorisedBrands } from "@/components/site/home/AuthorisedBrands";
import { SelectedWork } from "@/components/site/home/SelectedWork";
import { ShowroomFloors } from "@/components/site/home/ShowroomFloors";

export function Index() {
  const { t } = useI18n();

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

      {/* SELECTED WORK */}
      <SelectedWork />

      {/* AUTHORISED BRANDS */}
      <AuthorisedBrands />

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
