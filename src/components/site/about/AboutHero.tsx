"use client";

import { ArrowDown, Globe, MapPin } from "lucide-react";
import { DIRECTIONS_URL } from "@/components/site/contact/links";
import { SiteImage } from "@/components/site/SiteImage";
import { useText } from "@/components/site/products/text";
import { COMPANIES, HERO_PHOTOS, SHOWROOM_ALT, SHOWROOM_PHOTO } from "./content";
import { CompanyLogo, GRADIENT } from "./shared";

const external = { target: "_blank", rel: "noopener noreferrer" };
const rise = (i: number) => ({ "--i": i }) as React.CSSProperties;

function MergerStrip({
  className = "",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  const { L } = useText();
  return (
    <div
      style={style}
      className={`about-rise flex-wrap items-center gap-2.5 lg:mt-10 ${className}`}
    >
      <span className="text-[13px] text-[var(--c-subtle)]">
        {L("Formed by the merger of", "由以下公司合并而成")}
      </span>
      <div className="flex flex-nowrap items-center gap-2 sm:gap-2.5">
        {COMPANIES.map((c, i) => (
          <span key={c.key} className="contents">
            {i > 0 && (
              <span aria-hidden="true" className="text-sm text-[var(--c-subtle)]">
                +
              </span>
            )}
            <a
              href="#companies"
              aria-label={c.name}
              className="rounded-full border border-[var(--c-border)] bg-[var(--c-surface-2)] p-1 transition hover:border-[var(--c-border-strong)]"
            >
              <CompanyLogo src={c.logo} name={c.name} small />
            </a>
          </span>
        ))}
      </div>
    </div>
  );
}

export function AboutHero() {
  const { zh, L } = useText();

  return (
    <div className="-mt-16 p-2.5 lg:p-4">
      <section
        aria-labelledby="about-title"
        className="relative isolate overflow-hidden rounded-[28px] border border-[var(--c-border)] bg-[var(--c-surface)] lg:rounded-[32px]"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-40 -top-40 h-[560px] w-[760px] rounded-full bg-[#2e9a3c]/[.16] blur-[200px]" />
          <div className="absolute -bottom-48 -right-40 h-[600px] w-[700px] rounded-full bg-[#005a2c]/[.14] blur-[200px]" />
          <div className="absolute inset-0 hidden bg-[repeating-linear-gradient(90deg,var(--c-border)_0,var(--c-border)_1px,transparent_1px,transparent_200px)] opacity-60 lg:block" />
        </div>
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-[100px] hidden h-px bg-[var(--c-text)] opacity-[.12] xl:block"
        />

        <div className="mx-auto w-full max-w-[1200px] px-2.5 pb-[22px] pt-24 lg:px-8 lg:pb-14 lg:pt-[128px] xl:px-0">
          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_544px] lg:gap-[56px]">
            <div className="flex min-w-0 flex-col gap-[22px] px-2.5 lg:px-0">
              <p
                style={rise(0)}
                className="about-rise inline-flex h-8 w-fit items-center gap-2.5 rounded-full border border-[var(--c-border)] bg-[var(--c-surface-2)] px-3.5 text-xs font-semibold uppercase tracking-[.1em]"
              >
                <span aria-hidden="true" className="h-[7px] w-[7px] rounded-full bg-[#2e9a3c]" />
                {L("Our story", "我们的故事")}
              </p>

              <h1
                id="about-title"
                style={rise(1)}
                className="about-rise max-w-[600px] font-hero text-4xl font-bold leading-[1.04] tracking-[-.04em] lg:text-[62px]"
              >
                {zh ? (
                  <>
                    绿色能源与美好家居，<span className="text-[var(--c-accent)]">一站</span>
                    搞定。
                  </>
                ) : (
                  <>
                    One-stop for <span className="text-[var(--c-accent)]">green energy</span> and
                    better home.
                  </>
                )}
              </h1>

              <p
                style={rise(2)}
                className="about-rise max-w-[540px] text-[15px] leading-[1.55] text-[var(--c-muted)] lg:text-lg"
              >
                {L(
                  "Rooted in Rwanda and serving the eight countries of East Africa with green energy, landscape lighting and quality home products.",
                  "扎根卢旺达，以绿色能源、景观照明和优质家居产品服务东非八国。",
                )}
              </p>

              <div style={rise(3)} className="about-rise flex flex-col gap-3 lg:flex-row">
                <a
                  href="#segments"
                  className={`flex items-center justify-center gap-2.5 rounded-full px-6 py-4 text-[15px] font-semibold transition hover:brightness-110 active:scale-[.98] ${GRADIENT}`}
                >
                  {L("Explore our segments", "探索我们的业务")}
                  <ArrowDown aria-hidden="true" className="h-4 w-4" />
                </a>
                <a
                  href={DIRECTIONS_URL}
                  {...external}
                  className="flex items-center justify-center gap-2.5 rounded-full border border-[var(--c-border-strong)] bg-[var(--c-surface)] px-6 py-4 text-[15px] font-semibold transition hover:bg-[var(--c-surface-2)] active:scale-[.98]"
                >
                  <MapPin aria-hidden="true" className="h-4 w-4 text-[var(--c-accent)]" />
                  {L("Visit the showroom", "参观展厅")}
                </a>
              </div>

              <MergerStrip className="hidden lg:flex" style={rise(4)} />
            </div>

            {/* Collage */}
            <div className="flex flex-col gap-3 px-2.5 lg:gap-4 lg:px-0">
              <div className="relative h-[210px] overflow-hidden rounded-[22px] shadow-[0_24px_48px_-16px_rgba(0,0,0,.14)] lg:h-[330px] lg:rounded-[26px]">
                <SiteImage
                  src={SHOWROOM_PHOTO}
                  alt={zh ? SHOWROOM_ALT.zh : SHOWROOM_ALT.en}
                  priority
                  sizes="(min-width: 1024px) 544px, 100vw"
                  className="about-settle absolute inset-0 h-full w-full object-cover"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(0,0,0,.55))]"
                />
                <span className="absolute left-3 top-3 flex items-center gap-2 rounded-full bg-white py-1.5 pl-2.5 pr-3.5 text-[#0b1512] lg:left-auto lg:right-4 lg:top-4">
                  <Globe aria-hidden="true" className="h-4 w-4 text-[#005a2c]" />
                  <span className="leading-tight">
                    <span className="block font-hero text-sm font-bold lg:text-[15px]">
                      {L("8 countries", "8 个国家")}
                    </span>
                    <span className="block text-[11px] text-[#0b1512]/60">
                      {L("across East Africa", "遍布东非")}
                    </span>
                  </span>
                </span>
                <span className="absolute bottom-3 left-3 flex items-center gap-3 rounded-[18px] border border-white/15 bg-[#0b1512]/50 p-2.5 pr-4 backdrop-blur-[18px] lg:bottom-4 lg:left-4">
                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${GRADIENT}`}
                  >
                    <MapPin aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <span className="leading-tight text-white">
                    <span className="block text-[11px] text-white/70">
                      {L("Headquarters & showroom", "总部与展厅")}
                    </span>
                    <span className="block text-[13px] font-semibold lg:text-sm">
                      KN 89 St, No. 19, Muhima · Kigali
                    </span>
                  </span>
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 lg:gap-4">
                {HERO_PHOTOS.map((photo) => (
                  <div
                    key={photo.src}
                    className="relative h-[120px] overflow-hidden rounded-[18px] lg:h-[214px] lg:rounded-[22px]"
                  >
                    <SiteImage
                      src={photo.src}
                      alt={zh ? photo.alt.zh : photo.alt.en}
                      loading="eager"
                      sizes="(min-width: 1024px) 264px, 50vw"
                      className="about-settle absolute inset-0 h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <MergerStrip className="mt-3 flex lg:hidden" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
