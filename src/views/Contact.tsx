"use client";

import { ArrowRight, Mail } from "lucide-react";
import { CardLabel } from "@/components/site/contact/CardLabel";
import { ContactForm } from "@/components/site/contact/ContactForm";
import { ContactHero } from "@/components/site/contact/ContactHero";
import { BRAND_GRADIENT } from "@/components/site/contact/links";
import { ShowroomCard } from "@/components/site/contact/ShowroomCard";
import { BRAND_LOGOS } from "@/lib/brand-pages";
import { useI18n } from "@/lib/i18n/i18n";
import { SiteImage } from "@/components/site/SiteImage";

// The same logos as on the companies page.
const DIVISIONS = [
  { name: "Thinda", email: "thindacoltd@gmail.com", logo: BRAND_LOGOS.thinda },
  { name: "Thinko", email: "thinkocoltd@gmail.com", logo: BRAND_LOGOS.thinko },
  {
    name: "Mashariki Groove",
    email: "masharikigroove@gmail.com",
    logo: "/brands/mashariki-groove-logo.png",
  },
];

const CARD =
  "rounded-[20px] border border-[var(--c-border)] bg-[var(--c-surface)] p-[22px] lg:rounded-3xl lg:p-7";
const RING = "pointer-events-none absolute rounded-full border border-white/[.09]";

export function Contact() {
  const { t } = useI18n();

  return (
    <div className="contact-ui -mb-24">
      <ContactHero />

      <div className="mx-auto flex max-w-[600px] flex-col gap-4 px-5 pb-16 pt-12 lg:w-[min(1200px,100%-48px)] lg:max-w-none lg:gap-6 lg:px-0 lg:pb-24 lg:pt-24">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,720fr)_minmax(0,456fr)] lg:gap-6">
          <ContactForm />

          <div className="flex flex-col gap-4 lg:gap-6">
            <ShowroomCard />

            <section
              aria-labelledby="divisions-label"
              className={`${CARD} flex flex-1 flex-col justify-between`}
            >
              <div className="pb-3 lg:pb-4">
                <CardLabel id="divisions-label" n="03" text={t("contact.divisionsLabel")} />
              </div>
              {DIVISIONS.map((division) => (
                <a
                  key={division.name}
                  href={`mailto:${division.email}`}
                  className="group flex items-center gap-3.5 border-t border-[var(--c-border)] py-3.5 transition-colors hover:bg-[var(--c-surface-2)] lg:py-4"
                >
                  {/* The logos are dark artwork, so they sit on a white plate in both themes. */}
                  <span className="grid h-11 w-22 shrink-0 place-items-center rounded-[12px] border border-[var(--c-border)] bg-white px-1.5">
                    <SiteImage
                      sizes="88px"
                      src={division.logo}
                      alt=""
                      className="h-10 w-full object-contain"
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[15px] font-semibold">{division.name}</span>
                    <span className="mt-0.5 block truncate text-[13px] text-[var(--c-muted)]">
                      {division.email}
                    </span>
                  </span>
                  <Mail
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-[var(--c-subtle)] group-hover:text-[var(--c-accent)]"
                  />
                </a>
              ))}
              <p className="rounded-[14px] bg-[var(--c-surface-2)] px-4 py-3.5 text-[13px] leading-[1.5] text-[var(--c-muted)]">
                {t("contact.routingNote")}
              </p>
            </section>
          </div>
        </div>

        <section aria-labelledby="next-label" className={CARD}>
          <div className="pb-3 lg:pb-4">
            <CardLabel id="next-label" n="04" text={t("contact.nextLabel")} />
          </div>
          <ol className="lg:grid lg:grid-cols-3 lg:gap-6">
            {[0, 1, 2].map((i) => (
              <li
                key={i}
                className="flex items-start gap-3 border-t border-[var(--c-border)] py-3.5 lg:gap-3.5 lg:py-4"
              >
                <span
                  aria-hidden="true"
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-full font-hero text-sm font-bold shadow-[0_6px_14px_-4px_rgba(0,58,25,.25)] ${BRAND_GRADIENT}`}
                >
                  {i + 1}
                </span>
                <span className="min-w-0">
                  <span className="block text-[15px] font-semibold">
                    {t(`contact.steps.${i}.title`)}
                  </span>
                  <span className="mt-0.5 block text-[13px] text-[var(--c-muted)]">
                    {t(`contact.steps.${i}.text`)}
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section
          aria-labelledby="closing-title"
          className={`relative flex flex-col gap-4 overflow-hidden rounded-3xl px-6 py-8 lg:mt-12 lg:flex-row lg:items-center lg:justify-between lg:rounded-[32px] lg:p-14 ${BRAND_GRADIENT}`}
        >
          <span
            aria-hidden="true"
            className={`${RING} left-[200px] top-[-120px] h-[260px] w-[260px] lg:left-[820px] lg:top-[-260px] lg:h-[520px] lg:w-[520px]`}
          />
          <span
            aria-hidden="true"
            className={`${RING} left-[1000px] top-[-120px] hidden h-[360px] w-[360px] lg:block`}
          />
          <div className="relative">
            <h2
              id="closing-title"
              className="font-hero text-2xl font-bold leading-[1.18] tracking-[-0.48px] lg:text-[34px] lg:tracking-[-0.68px]"
            >
              {t("contact.closingTitle1")} <br className="hidden lg:block" />
              {t("contact.closingTitle2")}
            </h2>
            <p className="mt-2.5 text-sm leading-[1.5] text-white/[.72] lg:text-base">
              {t("contact.closingText")}
            </p>
          </div>
          <a
            href="#contact-form"
            className="relative flex h-[50px] shrink-0 items-center justify-center gap-2.5 rounded-full bg-white px-[26px] text-[15px] font-semibold text-[#003a19] transition hover:bg-white/90"
          >
            {t("contact.closingCta")}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </section>
      </div>
    </div>
  );
}
