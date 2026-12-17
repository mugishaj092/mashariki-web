"use client";

import { ArrowUpRight, MapPin, Navigation } from "lucide-react";
import { SHOWROOM } from "@/lib/home-content";
import { useI18n } from "@/lib/i18n/i18n";
import { CardLabel } from "./CardLabel";
import { BRAND_GRADIENT, DIRECTIONS_URL, SHOWROOM_LAT, SHOWROOM_LON } from "./links";

// A small box centred on the showroom, so the pin can sit in the middle of the map.
const BBOX = [
  SHOWROOM_LON - 0.0033,
  SHOWROOM_LAT - 0.0018,
  SHOWROOM_LON + 0.0033,
  SHOWROOM_LAT + 0.0018,
].join("%2C");

const BUTTON =
  "flex h-[46px] items-center justify-center rounded-full text-sm transition active:scale-[.98] lg:h-[42px]";
const RING = "contact-pulse absolute rounded-full bg-[#2e9a3c]";

export function ShowroomCard() {
  const { t } = useI18n();
  const external = { target: "_blank", rel: "noopener noreferrer" };

  return (
    <section
      aria-labelledby="showroom-title"
      className="rounded-[20px] border border-[var(--c-border)] bg-[var(--c-surface)] p-2.5 lg:rounded-3xl lg:p-3"
    >
      <div className="px-3.5 pb-3.5 pt-5 lg:px-5 lg:pb-5 lg:pt-6">
        <CardLabel n="02" text={t("contact.visitLabel")} />
        <h2
          id="showroom-title"
          className="mt-3 font-hero text-[22px] font-bold tracking-[-0.33px] lg:mt-3.5 lg:text-2xl lg:tracking-[-0.36px]"
        >
          {t("contact.visitTitle")}
        </h2>
        <p className="mt-3 flex items-start gap-2.5 text-sm leading-[1.6] text-[var(--c-muted)] lg:mt-3.5 lg:gap-3 lg:text-[15px]">
          <MapPin
            aria-hidden="true"
            className="h-[18px] w-[18px] shrink-0 text-[var(--c-accent)]"
          />
          <span>
            {t("contact.address")}
            <span className="hidden lg:inline">{t("contact.country")}</span>
          </span>
        </p>

        <div className="relative mt-3 h-40 overflow-hidden rounded-[12px] border border-[var(--c-border)] bg-[var(--c-surface-2)] lg:mt-3.5 lg:h-[180px]">
          {/* Kept still, so the pin always marks the showroom. Oversized to crop the
              embed's own buttons and credit bar; the credit is repeated below. */}
          <iframe
            title={t("contact.mapTitle")}
            src={`https://www.openstreetmap.org/export/embed.html?bbox=${BBOX}&layer=mapnik`}
            loading="lazy"
            tabIndex={-1}
            className="contact-map pointer-events-none absolute -left-24 -top-24 h-[calc(100%+12rem)] w-[calc(100%+12rem)] max-w-none"
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center">
              <span className={`${RING} h-[120px] w-[120px] opacity-[.07]`} />
              <span className={`${RING} h-[76px] w-[76px] opacity-[.14] [animation-delay:1.2s]`} />
              <span
                className={`relative grid h-9 w-9 place-items-center rounded-full border-[3px] border-white lg:h-10 lg:w-10 ${BRAND_GRADIENT}`}
              >
                <MapPin className="h-4 w-4 lg:h-[18px] lg:w-[18px]" />
              </span>
            </div>
            <span className="absolute left-1/2 top-[calc(50%+28px)] hidden -translate-x-1/2 whitespace-nowrap rounded-lg border border-[var(--c-border)] bg-[var(--c-surface)] px-2.5 py-[5px] text-xs font-semibold lg:block">
              {t("contact.mapTag")}
            </span>
          </div>
          <a
            href="https://www.openstreetmap.org/copyright"
            {...external}
            className="absolute bottom-0 right-0 rounded-tl-md bg-[var(--c-surface)] px-1.5 text-[10px] text-[var(--c-muted)]"
          >
            © OpenStreetMap contributors
          </a>
        </div>

        <div className="mt-3 flex flex-col gap-3 lg:mt-3.5 lg:flex-row lg:flex-wrap">
          <a
            href={DIRECTIONS_URL}
            {...external}
            className={`${BUTTON} gap-2 px-[18px] font-semibold hover:brightness-110 ${BRAND_GRADIENT}`}
          >
            <Navigation aria-hidden="true" className="h-[15px] w-[15px]" />
            {t("contact.directions")}
          </a>
          <a
            href={SHOWROOM.mapUrl}
            {...external}
            className={`${BUTTON} gap-1.5 border border-[var(--c-border-strong)] pl-[18px] pr-4 font-medium hover:bg-[var(--c-surface-2)]`}
          >
            {t("contact.openMaps")}
            <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
