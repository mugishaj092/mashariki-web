"use client";

import { ArrowDown, ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { track } from "@/lib/analytics";
import { useI18n } from "@/lib/i18n/i18n";
import { BRAND_GRADIENT, DIRECTIONS_URL, EMAIL, PHONES, WHATSAPP } from "./links";
import { SiteImage } from "@/components/site/SiteImage";

const CHANNELS = [
  { key: "whatsapp", icon: MessageCircle, ...WHATSAPP },
  { key: "call", icon: Phone, ...PHONES[0] },
  { key: "email", icon: Mail, ...EMAIL },
] as const;

const ROW = "flex items-center gap-3.5 py-3.5 lg:gap-3 lg:py-0 lg:pr-4 xl:gap-4 xl:pr-6";
const VALUE =
  "mt-0.5 block truncate font-hero text-base font-bold tracking-[-0.01em] lg:text-[15px] xl:text-lg";

const BUTTON =
  "flex h-[52px] items-center justify-center gap-2.5 rounded-full pl-6 pr-[22px] text-[15px] font-semibold transition active:scale-[.98]";

export function ContactHero() {
  const { t } = useI18n();
  const external = { target: "_blank", rel: "noopener noreferrer" };

  return (
    <section
      aria-labelledby="contact-title"
      className="relative isolate -mt-16 px-5 pb-9 lg:h-[780px] lg:px-0 lg:pb-0"
    >
      <SiteImage
        src="/images/hq-building.jpg"
        alt={t("contact.photoAlt")}
        fetchPriority="high"
        className="absolute inset-x-0 top-0 -z-30 h-[640px] w-full object-cover object-[38%_50%] lg:h-full lg:object-left"
      />
      <div
        aria-hidden="true"
        className="contact-hero__tint absolute inset-x-0 top-0 -z-20 h-[640px] lg:h-full"
      />
      <div
        aria-hidden="true"
        className="contact-hero__wash absolute inset-x-0 top-0 -z-10 h-[640px] lg:h-full"
      />

      <div className="relative mx-auto max-w-[560px] pt-36 lg:h-full lg:w-[min(1200px,100%-48px)] lg:max-w-none lg:pt-[171px]">
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-[100px] hidden h-px bg-[var(--c-text)] opacity-[.12] xl:block"
        />

        <div className="lg:max-w-[638px]">
          <p className="inline-flex h-8 items-center gap-2.5 rounded-full border border-[var(--c-border-strong)] bg-white/[.06] pl-3 pr-3.5 text-[13px] light:bg-white/75">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[#25d366] shadow-[0_0_0_3px_rgba(37,211,102,.25)]"
            />
            <span className="font-semibold">{t("contact.eyebrow")}</span>
            <span aria-hidden="true" className="h-3 w-px bg-[var(--c-text)] opacity-25" />
            <span className="font-medium opacity-65">{t("contact.place")}</span>
          </p>

          <h1
            id="contact-title"
            className="mt-5 font-hero text-[44px] font-bold leading-[1.02] tracking-[-1.32px] lg:mt-7 lg:text-[68px] lg:leading-none lg:tracking-[-2.38px]"
          >
            <span className="block">{t("contact.titleLine1")}</span>
            <span className="block text-white/45 light:text-[#0b1512]/[.42]">
              {t("contact.titleLine2")}
            </span>
          </h1>

          <p className="mt-4 max-w-[470px] text-[15px] leading-[1.6] opacity-[.72] lg:mt-7 lg:text-lg">
            {t("contact.subtitle")}
          </p>

          <div className="mt-6 flex flex-col gap-2.5 lg:mt-[34px] lg:flex-row lg:gap-3">
            <a
              href={WHATSAPP.href}
              {...external}
              onClick={() => track("whatsapp_click", "contact hero")}
              className={`${BUTTON} bg-[#25d366] text-[#0b1512] hover:brightness-105`}
            >
              <MessageCircle aria-hidden="true" className="h-[18px] w-[18px]" />
              {t("contact.whatsappUs")}
            </a>
            <a
              href="#contact-form"
              className={`${BUTTON} border border-[var(--c-text)]/30 hover:bg-[var(--c-text)]/5`}
            >
              <ArrowDown aria-hidden="true" className="h-[18px] w-[18px]" />
              {t("contact.sendMessage")}
            </a>
          </div>
        </div>

        {/* Showroom address */}
        <div className="mt-7 flex items-center gap-3.5 rounded-[14px] border border-white/10 bg-[#0b1512]/60 p-3 shadow-[0_16px_32px_-8px_rgba(11,21,18,.35)] backdrop-blur-[24px] light:border-[#0b1512]/[.08] light:bg-white/[.72] light:shadow-[0_16px_32px_-8px_rgba(11,21,18,.1)] lg:absolute lg:right-0 lg:top-[530px] lg:mt-0 lg:h-[70px] lg:w-[420px] lg:rounded-[20px] lg:px-4">
          <span
            className={`grid h-10 w-10 shrink-0 place-items-center rounded-[12px] ${BRAND_GRADIENT}`}
          >
            <MapPin aria-hidden="true" className="h-[18px] w-[18px]" />
          </span>
          <p className="min-w-0 flex-1">
            <span className="block text-xs font-medium opacity-65">
              {t("contact.showroomCard")}
            </span>
            <span className="block text-sm font-semibold lg:text-[15px]">
              {t("contact.showroomShort")}
            </span>
          </p>
          <a
            href={DIRECTIONS_URL}
            {...external}
            aria-label={t("contact.directions")}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-[#0b1512] transition hover:scale-105 light:bg-[#0b1512] light:text-white"
          >
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>

        {/* Contact channels: rows on phones, one glass bar on desktop */}
        <ul className="mt-3 border-b border-[var(--c-border-strong)] lg:absolute lg:inset-x-0 lg:top-[620px] lg:mt-0 lg:flex lg:h-24 lg:items-center lg:rounded-3xl lg:border lg:border-white/10 lg:bg-[#0b1512]/55 lg:px-6 lg:shadow-[0_20px_40px_-10px_rgba(11,21,18,.35)] lg:backdrop-blur-[28px] lg:light:border-[#0b1512]/[.07] lg:light:bg-white/[.72] lg:light:shadow-[0_20px_40px_-10px_rgba(11,21,18,.08)]">
          {CHANNELS.map(({ key, icon: Icon, label, href }) => {
            const icon = (
              <span
                className={`grid h-10 w-10 shrink-0 place-items-center rounded-[12px] lg:h-11 lg:w-11 ${
                  key === "whatsapp"
                    ? "bg-[#25d366] text-[#0b1512]"
                    : "border border-[var(--c-text)]/20"
                }`}
              >
                <Icon aria-hidden="true" className="h-[17px] w-[17px] lg:h-[18px] lg:w-[18px]" />
              </span>
            );
            const caption = (
              <span className="block text-xs font-medium opacity-55">
                {t(`contact.channels.${key}`)}
              </span>
            );
            return (
              <li
                key={key}
                className="min-w-0 border-t border-[var(--c-border-strong)] lg:flex-1 lg:border-l lg:border-t-0 lg:pl-5 lg:first:border-l-0 lg:first:pl-0 xl:pl-8 xl:first:pl-0"
              >
                {key === "call" ? (
                  // Two numbers, so each one is its own link.
                  <div className={ROW}>
                    {icon}
                    <span className="min-w-0 flex-1">
                      {caption}
                      {PHONES.map((phone) => (
                        <a
                          key={phone.href}
                          href={phone.href}
                          className={`${VALUE} hover:underline`}
                        >
                          {phone.label}
                        </a>
                      ))}
                    </span>
                  </div>
                ) : (
                  <a
                    href={href}
                    {...(key === "whatsapp" ? external : {})}
                    onClick={
                      key === "whatsapp" ? () => track("whatsapp_click", "contact bar") : undefined
                    }
                    className={`group ${ROW}`}
                  >
                    {icon}
                    <span className="min-w-0 flex-1">
                      {caption}
                      <span className={VALUE}>{label}</span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-[15px] w-[15px] shrink-0 opacity-60 transition group-hover:opacity-100 lg:hidden xl:block xl:h-4 xl:w-4"
                    />
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
