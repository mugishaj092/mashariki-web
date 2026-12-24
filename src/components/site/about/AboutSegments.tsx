"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteImage } from "@/components/site/SiteImage";
import { useText } from "@/components/site/products/text";
import { PROCESS, SEGMENTS } from "./content";
import { GRADIENT, SectionHead } from "./shared";

export function AboutSegments() {
  const { zh, L } = useText();

  return (
    <section
      id="segments"
      aria-labelledby="segments-title"
      className="mx-2.5 scroll-mt-20 rounded-[28px] bg-[var(--c-surface-2)] px-4 pb-6 pt-10 lg:mx-auto lg:w-[min(1296px,100%-48px)] lg:rounded-[36px] lg:px-12 lg:pb-14 lg:pt-[88px]"
    >
      <SectionHead
        id="segments-title"
        eyebrow={L("Our three core segments", "三大核心业务")}
        title={L("End-to-end services across East Africa.", "覆盖东非的端到端服务。")}
        sub={L(
          "From product supply to engineering construction, we deliver end-to-end green solutions.",
          "从产品供应到工程施工，我们提供端到端的绿色解决方案。",
        )}
      />

      <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-6">
        {SEGMENTS.map((seg, i) => (
          <li key={seg.href}>
            <Link
              href={seg.href}
              className="about-seg group relative block h-[380px] overflow-hidden rounded-[28px] bg-[#0b1512] shadow-[0_24px_48px_-18px_rgba(0,0,0,.14)] lg:h-[500px]"
            >
              <SiteImage
                src={seg.image}
                alt=""
                sizes="(min-width: 1024px) 384px, 100vw"
                className="about-seg__img absolute inset-0 h-full w-full object-cover"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.25)_0%,rgba(0,0,0,0)_30%,rgba(0,0,0,.1)_55%,rgba(11,21,18,.92)_100%)]"
              />
              <span
                aria-hidden="true"
                className="absolute left-5 top-5 rounded-full border border-white/25 bg-white/[.16] px-3 py-1 font-hero text-sm font-bold text-white backdrop-blur-[14px]"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="about-seg__arrow absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white text-[#0b1512] transition-colors duration-300">
                <ArrowUpRight aria-hidden="true" className="h-[18px] w-[18px]" />
              </span>
              <span className="absolute inset-x-6 bottom-6 flex flex-col gap-2 text-white">
                <h3 className="font-hero text-[22px] font-bold lg:text-[26px]">
                  {zh ? seg.title.zh : seg.title.en}
                </h3>
                <span className="text-[15px] leading-[1.55] text-white/80">
                  {zh ? seg.desc.zh : seg.desc.en}
                </span>
                <span className="mt-1 text-sm font-semibold text-[#5fcb73]">
                  {zh ? seg.link.zh : seg.link.en}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-col gap-5 lg:mt-10">
        <p className="text-[15px] font-semibold text-[var(--c-muted)]">
          {L(
            "How we deliver — one partner from start to finish",
            "我们如何交付——从头到尾一个合作伙伴",
          )}
        </p>
        <ol className="grid gap-3 md:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {PROCESS.map(({ icon: Icon, title, sub }, i) => (
            <li
              key={i}
              className="flex items-center gap-3.5 rounded-[20px] border border-[var(--c-border)] bg-[var(--c-surface)] p-3.5 lg:p-[18px]"
            >
              <span
                className={`grid h-[46px] w-[46px] shrink-0 place-items-center rounded-[14px] ${GRADIENT}`}
              >
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block font-hero text-[11px] font-bold tracking-[.06em] text-[var(--c-accent)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="block text-[15px] font-semibold leading-tight">
                  {zh ? title.zh : title.en}
                </span>
                <span className="mt-0.5 block text-xs text-[var(--c-subtle)]">
                  {zh ? sub.zh : sub.en}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
