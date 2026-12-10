import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { COMPANIES } from "@/lib/content";
import { getCompanies } from "@/lib/api";
import { PageHero } from "@/components/site/PageHero";
import { Section } from "@/components/site/Section";
import { FadeUp } from "@/components/site/Motion";
import { useI18n } from "@/lib/i18n/i18n";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/companies")({
  head: () =>
    seo({
      title: "Our Companies — Thinda, Thinko & Mashariki Groove | Mashariki Life",
      description:
        "Mashariki Life brings together Thinda (landscape lighting) and Thinko (green energy), with Mashariki Groove as its hospitality venue in Kigali.",
      path: "/companies",
    }),
  component: Companies,
});

// Each company is shown with its own logo.
const LOGOS: Record<string, { src: string; wide: boolean }> = {
  "mashariki-life": { src: "/brand-logo.png", wide: false },
  thinda: { src: "/brands/thinda-logo.png", wide: true },
  thinko: { src: "/brands/thinko-logo.png", wide: true },
  "mashariki-groove": { src: "/logo.png", wide: false },
};

function Companies() {
  const { t, language } = useI18n();
  const [companies, setCompanies] = useState(COMPANIES);
  useEffect(() => {
    getCompanies().then(setCompanies);
  }, []);
  return (
    <>
      <PageHero
        eyebrow={t("companies.eyebrow")}
        title={t("companies.title")}
        subtitle={t("companies.subtitle")}
      />
      <Section>
        <div className="space-y-12">
          {companies.map((c: any, i) => (
            <FadeUp key={c.slug}>
              <div
                className={`grid gap-8 rounded-3xl border border-border/60 bg-card p-6 md:grid-cols-2 md:items-center md:p-10 ${i % 2 ? "md:[&>div:first-child]:order-2" : ""}`}
              >
                <div className="grid h-56 place-items-center rounded-2xl bg-white p-8 shadow-inner ring-1 ring-black/5 md:h-72">
                  {LOGOS[c.slug] && (
                    <img
                      src={LOGOS[c.slug].src}
                      alt={`${c.name} logo`}
                      className={
                        LOGOS[c.slug].wide
                          ? "max-h-24 w-full max-w-sm object-contain"
                          : "h-40 w-40 object-contain md:h-52 md:w-52"
                      }
                    />
                  )}
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-emerald">
                    {language === "zh" ? t(`companiesData.${["masharikiLife", "thinda", "thinko", "masharikiGroove"][i]}.tag`) : c.tag}
                  </p>
                  <h2 className="mt-2 font-display text-4xl font-semibold">{c.name}</h2>
                  <p className="mt-4 text-base text-muted-foreground">
                    {language === "zh" ? t(`companiesData.${["masharikiLife", "thinda", "thinko", "masharikiGroove"][i]}.tagline`) : c.tagline}
                  </p>
                  <p className="mt-4 text-sm text-muted-foreground">
                    {t(`companies.details.${i}`)}
                  </p>
                  <Link
                    to={
                      c.slug === "thinda"
                        ? "/projects"
                        : c.slug === "thinko"
                          ? "/solutions"
                          : c.slug === "mashariki-groove"
                            ? "/mashariki-groove"
                            : "/about"
                    }
                    className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-emerald"
                  >
                    {t("nav.visit")} {c.name} <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </Section>
    </>
  );
}
