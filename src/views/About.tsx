"use client";

import { AboutCompanies } from "@/components/site/about/AboutCompanies";
import { AboutCta } from "@/components/site/about/AboutCta";
import { AboutHero } from "@/components/site/about/AboutHero";
import { AboutProfile } from "@/components/site/about/AboutProfile";
import { AboutSegments } from "@/components/site/about/AboutSegments";
import { AboutValues } from "@/components/site/about/AboutValues";
import { LedDisplaysSection } from "@/components/site/led/LedDisplaysSection";

export function About() {
  return (
    <div className="about-ui flex flex-col gap-14 pb-16 lg:gap-[120px] lg:pb-[120px]">
      <AboutHero />
      <AboutProfile />
      <AboutSegments />
      <LedDisplaysSection />
      <AboutCompanies />
      <AboutValues />
      <AboutCta />
    </div>
  );
}
