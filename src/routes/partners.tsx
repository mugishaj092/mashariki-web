import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PARTNERS } from "@/lib/content";
import { getPartners } from "@/lib/api";
import { PageHero } from "@/components/site/PageHero";
import { Section, SectionHeader } from "@/components/site/Section";
import { FadeUp } from "@/components/site/Motion";
import { useI18n } from "@/lib/i18n/i18n";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/partners")({
  head: () =>
    seo({
      title: "Authorized Brands — Mashariki Life",
      description:
        "Mashariki Life holds official authorizations from leading brands for solar PV and energy storage systems, new energy vehicles, and indoor and outdoor lighting fixtures.",
      path: "/partners",
    }),
  component: Partners,
});

function Partners() {
  const { t } = useI18n();
  const [partners, setPartners] = useState(PARTNERS);
  useEffect(() => {
    getPartners().then(setPartners);
  }, []);
  return (
    <>
      <PageHero
        eyebrow={t("partners.eyebrow")}
        title={t("partners.title")}
        subtitle={t("partners.subtitle")}
        image="/brand.png"
      />
      <Section>
        <SectionHeader eyebrow={t("partners.eyebrowEcosystem")} title={t("partners.titleEcosystem")} />
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {partners.map((p, i) => (
            <FadeUp key={p} delay={(i % 6) * 0.04}>
              <div className="grid h-24 place-items-center rounded-2xl border border-border/60 bg-card font-display text-lg font-semibold text-muted-foreground transition hover:border-emerald hover:text-foreground">
                {p}
              </div>
            </FadeUp>
          ))}
        </div>
      </Section>
    </>
  );
}
