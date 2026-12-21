"use client";

import { useText } from "@/components/site/products/text";
import { VALUES } from "./content";
import { Eyebrow } from "./shared";

export function AboutValues() {
  const { zh, L } = useText();

  return (
    <section
      aria-labelledby="work-title"
      className="mx-auto grid w-[min(1200px,100%-40px)] gap-8 lg:w-[min(1200px,100%-48px)] lg:grid-cols-[380px_minmax(0,1fr)] lg:gap-16"
    >
      <div className="flex flex-col gap-4">
        <Eyebrow>{L("How we work", "我们的工作方式")}</Eyebrow>
        <h2
          id="work-title"
          className="font-hero text-[28px] font-bold leading-[1.15] tracking-[-.03em] lg:text-[38px]"
        >
          {L("Quality you can trust, from sourcing to service.", "从采购到服务，品质值得信赖。")}
        </h2>
        <p className="text-[15px] leading-[1.65] text-[var(--c-muted)]">
          {L(
            "We empower urban development with green technology and upgrade residential living standards — fully supporting East Africa's green urbanisation and the pursuit of a higher quality of life.",
            "我们以绿色科技助力城市发展，提升居住水平——全力支持东非的绿色城镇化和对更高品质生活的追求。",
          )}
        </p>
      </div>

      <ul className="grid gap-3 sm:grid-cols-2 lg:gap-4">
        {VALUES.map(({ icon: Icon, title, text }) => (
          <li
            key={title.en}
            className="about-value flex flex-col gap-3.5 rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] p-6"
          >
            <span className="about-value__icon grid h-12 w-12 place-items-center rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface-2)] text-[var(--c-accent)]">
              <Icon aria-hidden="true" className="h-[22px] w-[22px]" />
            </span>
            <h3 className="font-hero text-lg font-bold">{zh ? title.zh : title.en}</h3>
            <p className="text-sm leading-[1.6] text-[var(--c-muted)]">{zh ? text.zh : text.en}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
