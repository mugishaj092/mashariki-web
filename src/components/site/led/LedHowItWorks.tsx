"use client";

import { useEffect, useRef, useState } from "react";
import { MessageSquare, Ruler, Truck, User } from "lucide-react";
import { useText } from "@/components/site/products/text";

export function LedHowItWorks() {
  const { L } = useText();
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return setSeen(true);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const steps = [
    {
      icon: MessageSquare,
      title: L("Tell us about your event", "告诉我们您的活动"),
      text: L(
        "Date, venue, indoor or outdoor, and roughly how big your audience is.",
        "日期、场地、室内或室外，以及大致的观众规模。",
      ),
    },
    {
      icon: Ruler,
      title: L("We recommend the right screen", "我们推荐合适的大屏"),
      text: L(
        "Size, pixel pitch and layout matched to your space — with a venue visit if needed.",
        "根据您的空间匹配尺寸、点间距和布局——必要时现场勘察。",
      ),
    },
    {
      icon: Truck,
      title: L("We deliver & set up", "我们送达并搭建"),
      text: L(
        "Our team brings, builds and tests the screen before your guests arrive.",
        "我们的团队在宾客到达前运送、搭建并测试大屏。",
      ),
    },
    {
      icon: User,
      title: L("Our technician runs it", "技术员全程运行"),
      text: L(
        "An on-site technician stays with the screen for your event.",
        "现场技术员全程陪伴大屏，直至活动结束。",
      ),
    },
  ];

  return (
    <section
      id="how-it-works"
      ref={ref}
      aria-labelledby="how-title"
      className={`led-how relative mx-2.5 scroll-mt-20 overflow-hidden rounded-[28px] bg-[#0b1512] px-5 pb-10 pt-12 text-white lg:mx-auto lg:w-[min(1296px,100%-48px)] lg:rounded-[36px] lg:px-14 lg:pb-[72px] lg:pt-[88px] ${seen ? "is-in" : ""}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-160px] h-[320px] w-[640px] -translate-x-1/2 rounded-full bg-[#005A2C]/50 blur-[110px]"
      />
      <div className="relative mx-auto flex max-w-[680px] flex-col items-center gap-4 text-center">
        <p className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[.12em] text-[#5FCB73]">
          <span aria-hidden="true" className="h-0.5 w-7 bg-[#5FCB73]" />
          {L("How renting works", "租赁流程")}
        </p>
        <h2
          id="how-title"
          className="font-hero text-[28px] font-bold leading-[1.15] tracking-[-.03em] lg:text-[44px]"
        >
          {L("From first message to final applause.", "从第一条消息到最后的掌声。")}
        </h2>
        <p className="text-[15px] leading-[1.6] text-white/65 lg:text-[17px]">
          {L(
            "Four simple steps — we handle the technical side so you can focus on your event.",
            "简单四步——技术环节交给我们，您专注于活动本身。",
          )}
        </p>
      </div>

      <ol className="relative mt-10 flex flex-col gap-8 lg:mt-16 lg:grid lg:grid-cols-4 lg:gap-8">
        <span
          aria-hidden="true"
          className="led-line absolute bottom-8 left-8 top-8 w-0.5 bg-[linear-gradient(180deg,rgba(95,203,115,.7),rgba(95,203,115,.15))] lg:inset-x-[12.5%] lg:bottom-auto lg:left-[12.5%] lg:right-[12.5%] lg:top-8 lg:h-0.5 lg:w-auto lg:bg-[linear-gradient(90deg,rgba(95,203,115,.7),rgba(95,203,115,.15))]"
        />
        {steps.map(({ icon: Icon, title, text }, i) => (
          <li
            key={title}
            className="led-step relative flex gap-5 lg:flex-col lg:items-center lg:text-center"
            style={{ "--i": i } as React.CSSProperties}
          >
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full border-2 border-[#5FCB73]/50 bg-[linear-gradient(90deg,#005A2C,#003A19)] shadow-[0_0_30px_rgba(95,203,115,.25)]">
              <Icon aria-hidden="true" className="h-6 w-6" />
            </span>
            <div className="lg:mt-5">
              <p className="text-[11px] font-semibold uppercase tracking-[.12em] text-[#5FCB73]">
                {L("Step", "步骤")} {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-1.5 font-hero text-[19px] font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-[1.55] text-white/65">{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
