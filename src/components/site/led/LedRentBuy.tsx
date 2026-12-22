"use client";

import { ArrowRight, Calendar, Check, ShoppingBag } from "lucide-react";
import { useText } from "@/components/site/products/text";
import type { LedMode, LedPrefill } from "@/lib/led";
import { BTN, GRADIENT, SectionHead } from "./shared";

export function LedRentBuy({ onQuote }: { onQuote: (p: Partial<LedPrefill>) => void }) {
  const { L } = useText();

  const cards: {
    mode: LedMode;
    icon: typeof Calendar;
    iconClass: string;
    tag: string;
    tagClass: string;
    title: string;
    text: string;
    list: string[];
    cta: string;
  }[] = [
    {
      mode: "rent",
      icon: Calendar,
      iconClass: "bg-[#F59E0B]/[.14] text-[#D97706]",
      tag: L("For events", "活动专用"),
      tagClass: "text-[#D97706]",
      title: L("Rent a screen", "租用大屏"),
      text: L(
        "The full package for your event — the screen, the setup and the people to run it.",
        "为您的活动提供完整方案——大屏、搭建以及运行它的人员。",
      ),
      list: [
        L("Indoor or outdoor screens", "室内或室外大屏"),
        L("Sized to your stage or venue", "按舞台或场地定制尺寸"),
        L("Delivery & professional setup", "送达与专业搭建"),
        L("On-site technician during your event", "活动期间现场技术员"),
        L("Ideal for one-off events", "适合一次性活动"),
      ],
      cta: L("Get a rental quote", "获取租赁报价"),
    },
    {
      mode: "buy",
      icon: ShoppingBag,
      iconClass: "bg-[#2E9A3C]/[.14] text-[var(--c-accent)]",
      tag: L("Permanent", "长期安装"),
      tagClass: "text-[var(--c-accent)]",
      title: L("Buy a screen", "购买大屏"),
      text: L(
        "A permanent display for your business, building or venue — supplied and installed by our team.",
        "为您的企业、建筑或场地提供固定显示屏——由我们的团队供货并安装。",
      ),
      list: [
        L("Indoor & outdoor models", "室内与室外型号"),
        L("Outright purchase with warranty", "一次性购买并享质保"),
        L("Installation by our team", "由我们的团队安装"),
        L("See it live at our Muhima showroom", "在 Muhima 展厅现场查看"),
        L("Ideal for permanent installations", "适合固定安装"),
      ],
      cta: L("Get a purchase quote", "获取购买报价"),
    },
  ];

  return (
    <section
      id="rent-or-buy"
      aria-labelledby="rent-buy-title"
      className="mx-2.5 scroll-mt-20 rounded-[28px] bg-[var(--c-surface-2)] px-4 pb-5 pt-10 lg:mx-auto lg:w-[min(1296px,100%-48px)] lg:rounded-[36px] lg:px-12 lg:pb-12 lg:pt-[88px]"
    >
      <SectionHead
        id="rent-buy-title"
        eyebrow={L("Rent or buy", "租赁还是购买")}
        title={L("Pick what fits your plans.", "选择适合您的方案。")}
        sub={L(
          "Rent for one-off events, buy for permanent screens. Not sure? Our team will help you decide.",
          "一次性活动选择租赁，固定大屏选择购买。拿不准？我们的团队会帮您决定。",
        )}
      />
      <div className="mt-8 grid items-stretch gap-6 lg:mt-14 lg:grid-cols-2">
        {cards.map((c) => {
          const rent = c.mode === "rent";
          return (
            <article
              key={c.mode}
              className={`flex flex-col gap-5 rounded-[28px] bg-[var(--c-surface)] p-6 lg:p-8 ${
                rent
                  ? "border-[1.5px] border-[var(--c-accent)] shadow-[0_24px_48px_-20px_rgba(0,90,44,.25)]"
                  : "border border-[var(--c-border)]"
              }`}
            >
              <div className="flex items-start justify-between">
                <span
                  className={`grid h-[52px] w-[52px] place-items-center rounded-2xl ${c.iconClass}`}
                >
                  <c.icon aria-hidden="true" className="h-6 w-6" />
                </span>
                <span className={`text-[11px] font-bold uppercase tracking-[.1em] ${c.tagClass}`}>
                  {c.tag}
                </span>
              </div>
              <h3 className="font-hero text-2xl font-bold lg:text-[30px]">{c.title}</h3>
              <p className="text-[15px] leading-[1.6] text-[var(--c-muted)]">{c.text}</p>
              <ul className="flex flex-col gap-3.5 border-t border-[var(--c-border)] pt-5">
                {c.list.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[15px] font-medium">
                    <span
                      className={`grid h-5 w-5 shrink-0 place-items-center rounded-full ${
                        rent ? `${GRADIENT}` : "bg-[var(--c-surface-2)]"
                      }`}
                    >
                      <Check aria-hidden="true" className="h-3 w-3" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href="#quote"
                onClick={(e) => {
                  e.preventDefault();
                  onQuote({ mode: c.mode });
                }}
                className={`${BTN} mt-auto h-[54px] w-full hover:brightness-110 ${
                  rent ? GRADIENT : "bg-[var(--c-text)] text-[var(--c-surface)]"
                }`}
              >
                {c.cta}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </article>
          );
        })}
      </div>
    </section>
  );
}
