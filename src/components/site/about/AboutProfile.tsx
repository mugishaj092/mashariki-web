"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Building2, Globe, Layers, MapPin, ShieldCheck } from "lucide-react";
import crew from "@/assets/images/hero/led-setup-crew.webp";
import { SiteImage } from "@/components/site/SiteImage";
import { useText } from "@/components/site/products/text";
import { FACTS } from "./content";
import { Eyebrow, GRADIENT } from "./shared";

const FACT_ICONS = [Globe, Layers, Building2, MapPin];

/** Counts up from 0 once on screen; reduced motion shows the final number. */
function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();
  const [n, setN] = useState(to);

  useEffect(() => {
    if (!inView || reduced) return;
    const controls = animate(0, to, {
      duration: 0.6,
      ease: "easeOut",
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduced, to]);

  return <span ref={ref}>{n}</span>;
}

export function AboutProfile() {
  const { zh, L } = useText();

  return (
    <div className="mx-auto w-[min(1200px,100%-40px)] lg:w-[min(1200px,100%-48px)]">
      <section id="profile" aria-labelledby="profile-title" className="scroll-mt-24">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-stretch lg:gap-20">
          <div className="flex flex-col gap-4">
            <Eyebrow>{L("Company profile", "公司简介")}</Eyebrow>
            <h2
              id="profile-title"
              className="font-hero text-[28px] font-bold leading-[1.18] tracking-[-.03em] lg:text-[40px]"
            >
              {L(
                "A comprehensive green industry service provider with deep market presence across East Africa.",
                "一家综合性绿色产业服务商，深耕东非市场。",
              )}
            </h2>
            <div className="relative mt-3 hidden min-h-[220px] flex-1 overflow-hidden rounded-[28px] shadow-[0_24px_48px_-18px_rgba(0,0,0,.18)] lg:block">
              <SiteImage
                src={crew.src}
                alt={L(
                  "Mashariki Life crew setting up an LED screen installation",
                  "Mashariki Life 团队正在安装 LED 屏幕",
                )}
                sizes="580px"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgba(11,21,18,.8))]"
              />
              <span className="absolute inset-x-5 bottom-5 flex items-center gap-3 text-white">
                <span
                  className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${GRADIENT}`}
                >
                  <ShieldCheck aria-hidden="true" className="h-[18px] w-[18px]" />
                </span>
                <span className="text-sm font-semibold leading-snug">
                  {L(
                    "Supply, design, build and operate — one partner",
                    "供应、设计、施工与运营——一个合作伙伴",
                  )}
                </span>
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-5 text-[15px] leading-[1.7] text-[var(--c-muted)] lg:pt-[40px] lg:text-base">
            <p className="lg:text-lg lg:leading-[1.6] lg:text-[var(--c-text)]">
              {L(
                "Mashariki Life is headquartered in Rwanda, with deep market presence across eight East African countries.",
                "Mashariki Life 总部位于卢旺达，业务深入东非八国市场。",
              )}
            </p>
            <div className="relative overflow-hidden rounded-[20px] border border-[var(--c-border)] bg-[var(--c-surface)] px-[22px] py-5 lg:pl-[26px] shadow-[0_16px_32px_-16px_rgba(0,0,0,.08)]">
              <span
                aria-hidden="true"
                className={`absolute inset-y-0 left-0 hidden w-1 lg:block ${GRADIENT}`}
              />
              <p className="text-[15px] font-semibold text-[var(--c-text)]">
                {L("Formed by the merger of Thinda and Thinko", "由 Thinda 与 Thinko 合并而成")}
              </p>
              <p className="mt-2 text-sm leading-[1.65]">
                {L(
                  "We integrate premium industrial resources from China and hold official authorised distribution rights for a full line-up of top-tier brands — solar PV & energy storage, new energy vehicles, electric two-wheelers, indoor & outdoor lighting and more.",
                  "我们整合来自中国的优质产业资源，持有全系列一线品牌的官方授权分销权——涵盖光伏与储能、新能源汽车、电动两轮车、室内外照明等。",
                )}
              </p>
            </div>
            <p>
              {L(
                "We implement strict full-lifecycle quality control and deliver complete end-to-end supporting services — empowering urban development with green technology and raising residential living standards across East Africa.",
                "我们实施严格的全生命周期质量控制，提供完整的端到端配套服务——以绿色科技助力城市发展，提升东非居民的居住水平。",
              )}
            </p>
          </div>
        </div>

        <ul
          aria-label={zh ? "关键数据" : "Key facts"}
          className="mt-10 grid grid-cols-2 gap-2.5 lg:mt-14 lg:grid-cols-4 lg:gap-0 lg:overflow-hidden lg:rounded-[28px] lg:border lg:border-[var(--c-border)] lg:bg-[var(--c-surface)] lg:shadow-[0_20px_40px_-24px_rgba(0,0,0,.1)]"
        >
          {FACTS.map((fact, i) => {
            const Icon = FACT_ICONS[i];
            return (
              <li
                key={i}
                className={`group relative flex flex-col gap-3 rounded-[20px] border border-[var(--c-border)] bg-[var(--c-surface)] p-4 transition-colors lg:flex-row lg:items-start lg:gap-4 lg:rounded-none lg:border-0 lg:px-6 lg:py-6 lg:hover:bg-[var(--c-surface-2)] ${
                  i > 0 ? "lg:border-l lg:border-[var(--c-border)]" : ""
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 hidden h-[3px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100 lg:block ${GRADIENT}`}
                />
                <span className="hidden h-10 w-10 shrink-0 place-items-center rounded-xl border border-[var(--c-border)] bg-[var(--c-surface-2)] text-[var(--c-accent)] transition-colors group-hover:border-transparent group-hover:bg-[#005a2c] group-hover:text-white lg:grid lg:h-11 lg:w-11">
                  <Icon aria-hidden="true" className="h-[18px] w-[18px]" />
                </span>
                <div className="min-w-0">
                  <p className="font-hero text-[40px] font-bold leading-none tracking-[-.04em] text-[var(--c-accent)] tabular-nums lg:text-[38px]">
                    <CountUp to={fact.n} />
                  </p>
                  <p className="mt-2 text-sm font-semibold">{zh ? fact.label.zh : fact.label.en}</p>
                  <p className="mt-0.5 text-xs leading-[1.5] text-[var(--c-subtle)]">
                    {zh ? fact.sub.zh : fact.sub.en}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
