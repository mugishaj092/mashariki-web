"use client";

import { Check, Plus } from "lucide-react";
import { SiteImage } from "@/components/site/SiteImage";
import { useText } from "@/components/site/products/text";
import { COMPANIES } from "./content";
import { CompanyLogo, GRADIENT, SectionHead } from "./shared";

export function AboutCompanies() {
  const { zh, L } = useText();

  return (
    <section
      id="companies"
      aria-labelledby="companies-title"
      className="mx-auto w-[min(1200px,100%-40px)] scroll-mt-24 lg:w-[min(1200px,100%-48px)]"
    >
      <SectionHead
        id="companies-title"
        eyebrow={L("Our companies", "我们的公司")}
        title={L("Two specialists. One group.", "两家专业公司，一个集团。")}
        sub={L(
          "Mashariki Life brings together Thinda and Thinko — each a leader in its field, now under one roof.",
          "Mashariki Life 汇聚 Thinda 与 Thinko——各自领先于所在领域，如今合于一家。",
        )}
      />

      <div className="mt-8 grid items-stretch gap-4 lg:mt-14 lg:grid-cols-2 lg:gap-6">
        {COMPANIES.map((c) => (
          <article
            key={c.key}
            className="flex flex-col rounded-[28px] border border-[var(--c-border)] bg-[var(--c-surface)] p-2 shadow-[0_20px_40px_-20px_rgba(0,0,0,.06)] lg:rounded-[32px]"
          >
            <div className="grid grid-cols-2 gap-2">
              {c.photos.map((photo) => (
                <SiteImage
                  key={photo.src}
                  src={photo.src}
                  alt={zh ? photo.alt.zh : photo.alt.en}
                  sizes="(min-width: 1024px) 290px, 45vw"
                  className="h-[150px] w-full rounded-[20px] object-cover lg:h-[220px] lg:rounded-3xl"
                />
              ))}
            </div>

            <div className="flex flex-1 flex-col gap-[18px] p-[18px] lg:p-7">
              <div className="flex items-center gap-3.5">
                <CompanyLogo src={c.logo} name={c.name} />
                <div>
                  <h3 className="font-hero text-[19px] font-bold leading-tight lg:text-2xl">
                    {zh ? c.title.zh : c.title.en}
                  </h3>
                </div>
              </div>

              <p className="text-[15px] leading-[1.65] text-[var(--c-muted)]">
                {zh ? c.desc.zh : c.desc.en}
              </p>

              <ul className="flex flex-wrap gap-2">
                {c.services.map((s) => (
                  <li
                    key={s.en}
                    className="flex items-center gap-1.5 rounded-full border border-[var(--c-border)] bg-[var(--c-surface-2)] px-[13px] py-2 text-[13px] font-medium"
                  >
                    <Check aria-hidden="true" className="h-3.5 w-3.5 text-[var(--c-accent)]" />
                    {zh ? s.zh : s.en}
                  </li>
                ))}
              </ul>

              <div className="mt-auto grid gap-4 border-t border-[var(--c-border)] pt-[18px] lg:grid-cols-2 lg:gap-0">
                {c.details.map((d, i) => (
                  <div
                    key={d.label.en}
                    className={`flex flex-col gap-1.5 ${
                      i === 0 ? "lg:border-r lg:border-[var(--c-border)] lg:pr-5" : "lg:pl-5"
                    }`}
                  >
                    <p
                      style={{ color: c.color }}
                      className="text-[11px] font-semibold uppercase tracking-[.08em]"
                    >
                      {zh ? d.label.zh : d.label.en}
                    </p>
                    <p className="text-[13px] leading-[1.6] text-[var(--c-muted)]">
                      {zh ? d.text.zh : d.text.en}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Together bar */}
      <div
        className={`mt-4 flex flex-col items-center gap-3 rounded-3xl p-5 text-center lg:mt-6 lg:flex-row lg:justify-between lg:rounded-full lg:py-3.5 lg:pl-6 lg:pr-3.5 lg:text-left ${GRADIENT}`}
      >
        <div className="flex flex-wrap items-center justify-center gap-2.5 text-sm font-semibold">
          <span>Thinda</span>
          <Plus aria-hidden="true" className="h-3.5 w-3.5 text-white/60" />
          <span>Thinko</span>
          <span aria-hidden="true">=</span>
          <span className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center overflow-hidden rounded-full bg-white">
              <SiteImage
                src="/brand-logo.png"
                alt=""
                sizes="40px"
                className="h-full w-full object-contain"
              />
            </span>
            <span className="font-hero text-[17px] font-bold">Mashariki Life</span>
          </span>
        </div>
        <p className="pr-3 text-sm font-medium text-white/75">
          {L(
            "One group · one-stop for green energy and better home",
            "一个集团 · 绿色能源与美好家居一站式服务",
          )}
        </p>
      </div>
    </section>
  );
}
