"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Bath,
  Battery,
  Calendar,
  Car,
  Compass,
  Lamp,
  LayoutGrid,
  Lightbulb,
  Monitor,
  Radio,
  Sun,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import bathroom from "@/assets/images/hero/bathroom.webp";
import batteryStorage from "@/assets/images/hero/battery-storage.webp";
import landscapeGarden from "@/assets/images/hero/landscape-garden.webp";
import ledFacade from "@/assets/images/hero/led-facade.webp";
import setupCrew from "@/assets/images/hero/led-setup-crew.webp";
import ledStage from "@/assets/images/hero/led-stage.webp";
import livingLighting from "@/assets/images/hero/living-lighting.webp";
import solarCanopy from "@/assets/images/hero/solar-canopy.webp";
import rooftopHome from "@/assets/images/hero/solar-rooftop-home.webp";
import streetLights from "@/assets/images/hero/solar-street-lights.webp";
import { Eyebrow, GRADIENT } from "@/components/site/led/shared";
import { useText } from "@/components/site/products/text";
import { SiteImage } from "@/components/site/SiteImage";
import { ledQuoteHref, LED_PATH } from "@/lib/led";

type Text = [en: string, zh: string];

const CHIPS: { label: Text; dot: string }[] = [
  { label: ["Rent for events", "活动租赁"], dot: "#FBBF24" },
  { label: ["Buy to keep", "购买自用"], dot: "#5FCB73" },
  { label: ["Indoor & outdoor", "室内与室外"], dot: "#FFFFFF" },
];

type Line = {
  slug: string;
  title: Text;
  desc: Text;
  alt: Text;
  icon: LucideIcon;
  image: string;
  href: string;
};

const HEADLINE: (Line & { link: Text; area: string })[] = [
  {
    slug: "green-energy",
    area: "ps-green",
    icon: Sun,
    title: ["Green Energy", "绿色能源"],
    desc: [
      "Solar PV, storage and hybrid systems for homes, businesses and utilities.",
      "面向家庭、企业与公用事业的光伏、储能与混合系统。",
    ],
    link: ["Explore green energy", "了解绿色能源"],
    alt: ["House with rooftop solar panels above a city at sunset", "屋顶装有太阳能板的住宅"],
    image: rooftopHome.src,
    href: "/solutions",
  },
  {
    slug: "landscape-lighting",
    area: "ps-land",
    icon: Lightbulb,
    title: ["Landscape Lighting", "景观照明"],
    desc: ["Urban, road and architectural lighting.", "城市、道路与建筑照明。"],
    link: ["Explore", "了解更多"],
    alt: ["Garden with palm trees and path lights at night", "夜间亮灯的棕榈园林"],
    image: landscapeGarden.src,
    href: "/projects",
  },
  {
    slug: "quality-home",
    area: "ps-home",
    icon: Lamp,
    title: ["Quality Home", "品质家居"],
    desc: ["Home lamps, decor materials and appliances.", "家居灯具、装饰材料与电器。"],
    link: ["Explore", "了解更多"],
    alt: ["Living room lit by warm pendant lamps", "暖色吊灯照亮的客厅"],
    image: livingLighting.src,
    href: "/products?category=pendant-decorative,table-floor-lamps,bathroom-sanitary",
  },
];

const MORE: Line[] = [
  {
    slug: "energy-storage",
    icon: Battery,
    title: ["Energy Storage", "储能系统"],
    desc: ["Residential and C&I energy storage.", "户用与工商业储能。"],
    alt: ["Wall-mounted battery storage units", "壁挂式储能电池"],
    image: batteryStorage.src,
    href: "/products?category=solar-energy-storage",
  },
  {
    slug: "smart-street-lights",
    icon: Radio,
    title: ["Smart Street Lights", "智慧路灯"],
    desc: ["Smart dimming, public Wi-Fi, 5G ready.", "智能调光、公共 Wi-Fi、支持 5G。"],
    alt: ["Solar street lights along a road at dusk", "黄昏道路旁的太阳能路灯"],
    image: streetLights.src,
    href: "/products?category=street-traffic-lights",
  },
  {
    slug: "design-engineering",
    icon: Compass,
    title: ["Design & Engineering", "设计与工程"],
    desc: ["Solution design and project construction.", "方案设计与项目施工。"],
    alt: ["Building facade lit with green LED lines", "绿色 LED 灯带勾勒的建筑立面"],
    image: ledFacade.src,
    href: "/solutions",
  },
  {
    slug: "installation-maintenance",
    icon: Wrench,
    title: ["Installation & Maintenance", "安装与维护"],
    desc: ["Construction, installation and after-sales.", "施工、安装与售后。"],
    alt: ["Crew setting up an LED screen", "正在搭建 LED 屏幕的团队"],
    image: setupCrew.src,
    href: "/contact",
  },
  {
    slug: "building-materials",
    icon: Bath,
    title: ["Building Materials", "建筑材料"],
    desc: ["Doors, windows and bathroom fittings.", "门窗与卫浴配件。"],
    alt: ["Bathroom with a lit vanity and mirror", "带灯光浴室柜与镜子的卫生间"],
    image: bathroom.src,
    href: "/products?category=doors-windows,bathroom-sanitary",
  },
  {
    slug: "new-energy-vehicles",
    icon: Car,
    title: ["New Energy Vehicles", "新能源汽车"],
    desc: ["EVs, motorcycles and chargers.", "电动汽车、摩托车与充电桩。"],
    alt: ["Cars parked under a solar canopy", "停在光伏车棚下的汽车"],
    image: solarCanopy.src,
    href: "/contact",
  },
];

/** Fades up once when scrolled into view; stays still for reduced motion. */
function Rise({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const still = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={still ? { duration: 0 } : { duration: 0.5, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

function TileTop({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <span className="grid h-[46px] w-[46px] place-items-center rounded-[14px] border border-white/25 bg-white/[.16] backdrop-blur-[14px]">
        <Icon aria-hidden="true" className="h-5 w-5" />
      </span>
      <span className="ps-arrow grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-[#0b1512] md:h-11 md:w-11">
        {/* Rests at -45° (pointing up-right) and straightens on hover. */}
        <ArrowRight aria-hidden="true" className="h-[18px] w-[18px]" />
      </span>
    </div>
  );
}

const PILL =
  "inline-flex h-[46px] items-center justify-center gap-2.5 rounded-full px-5 text-sm font-semibold transition focus-visible:!outline-white";

function FeaturedTile() {
  const { L } = useText();
  const title = L("LED Display Screens", "LED 显示屏");

  return (
    <div className="ps-tile ps-tile--led">
      <SiteImage
        src={ledStage.src}
        alt={L(
          "Stage with a large LED screen and beams of light over the crowd",
          "舞台大型 LED 屏幕与观众上方的灯光",
        )}
        className="ps-img"
      />
      <span aria-hidden="true" className="ps-shade" />
      <Link href={LED_PATH} aria-label={title} className="ps-stretch" />

      <TileTop icon={Monitor} />

      <div className="flex flex-col items-start gap-3">
        <p className="inline-flex items-center gap-2 rounded-full border border-[#FBBF24]/35 bg-[#FBBF24]/[.14] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[.1em] text-[#FDE68A] backdrop-blur-[14px]">
          <span className="relative h-[7px] w-[7px]">
            <span className="absolute inset-0 animate-ping rounded-full bg-[#FBBF24] motion-reduce:hidden" />
            <span className="absolute inset-0 rounded-full bg-[#FBBF24]" />
          </span>
          {L("Our #1 service in Rwanda", "我们在卢旺达的首要服务")}
        </p>
        <h3 className="font-hero text-[28px] font-bold leading-[1.12] tracking-[-.03em] md:text-[40px]">
          {title}
        </h3>
        <p className="max-w-[540px] text-sm leading-[1.6] text-white/75 md:text-base">
          {L(
            "Indoor and outdoor LED screens — rent one for your event, or buy one to keep. With delivery, setup and on-site technicians.",
            "室内与室外 LED 大屏——可为活动租用，也可购买长期使用。含送达、搭建与现场技术员。",
          )}
        </p>
        <ul className="flex flex-wrap gap-2">
          {CHIPS.map(({ label, dot }) => (
            <li
              key={dot}
              className="inline-flex items-center gap-2 rounded-full border border-white/[.18] bg-white/10 px-3 py-1.5 text-xs font-semibold backdrop-blur-[14px]"
            >
              <span
                aria-hidden="true"
                className="h-[7px] w-[7px] rounded-full"
                style={{ background: dot }}
              />
              {L(...label)}
            </li>
          ))}
        </ul>
        {/* Above the stretched link, so each button is its own target. */}
        <div className="relative z-[2] mt-1.5 flex w-full flex-col gap-2.5 md:w-auto md:flex-row">
          <Link href={ledQuoteHref("rent")} className={`${PILL} ${GRADIENT} hover:brightness-125`}>
            <Calendar aria-hidden="true" className="h-4 w-4" />
            {L("Rent a screen", "租用大屏")}
          </Link>
          <Link
            href={LED_PATH}
            className={`${PILL} border border-white/25 bg-white/10 backdrop-blur-[14px] hover:bg-white/20`}
          >
            {L("Explore LED displays", "了解 LED 显示屏")}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function ProductsServices() {
  const { L } = useText();

  return (
    <section
      id="products-services"
      aria-labelledby="ps-title"
      className="home-ui px-5 py-16 lg:py-[120px]"
    >
      <div className="mx-auto w-full max-w-[1200px]">
        <Rise className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div className="flex flex-col gap-4 lg:max-w-[700px]">
            <Eyebrow>{L("Products and services", "产品与服务")}</Eyebrow>
            <h2
              id="ps-title"
              className="font-hero text-[32px] font-bold leading-[1.06] tracking-[-.035em] lg:text-[52px]"
            >
              {L("One stop for ", "一站式")}
              <span className="text-[var(--c-accent)]">{L("green energy", "绿色能源")}</span>
              {L(" and better home.", "与品质家居。")}
            </h2>
          </div>
          <div className="flex flex-col items-stretch gap-5 md:items-start lg:w-[380px]">
            <p className="text-[15px] leading-[1.6] text-[var(--c-muted)] lg:text-base">
              {L(
                "Ten product and service lines under one roof — from LED screens and solar to lighting, home materials and engineering.",
                "十大产品与服务线汇于一处——从 LED 屏幕、太阳能到照明、家装材料与工程。",
              )}
            </p>
            <Link
              href="/products"
              className="inline-flex h-[43px] items-center justify-center gap-2.5 rounded-full bg-[var(--c-text)] px-5 text-sm font-semibold text-[var(--c-surface)] transition hover:opacity-90"
            >
              <LayoutGrid aria-hidden="true" className="h-4 w-4" />
              {L("View all products", "查看全部产品")}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </Rise>

        <div className="ps-bento mt-8 lg:mt-12">
          <Rise className="ps-led">
            <FeaturedTile />
          </Rise>
          {HEADLINE.map((line, i) => (
            <Rise key={line.slug} className={line.area} delay={(i + 1) * 0.08}>
              <div className="ps-tile">
                <SiteImage
                  src={line.image}
                  alt={L(...line.alt)}
                  sizes="(min-width: 75rem) 590px, 100vw"
                  className="ps-img"
                />
                <span aria-hidden="true" className="ps-shade" />
                <Link href={line.href} aria-label={L(...line.title)} className="ps-stretch" />
                <TileTop icon={line.icon} />
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-hero text-[17px] font-bold leading-[1.15] tracking-[-.02em] md:text-[22px]">
                    {L(...line.title)}
                  </h3>
                  <p className="text-xs leading-[1.55] text-white/75 md:text-sm">
                    {L(...line.desc)}
                  </p>
                  <p aria-hidden="true" className="text-[13px] font-semibold text-[#5FCB73]">
                    {L(...line.link)} →
                  </p>
                </div>
              </div>
            </Rise>
          ))}
        </div>

        <div className="mt-8 flex items-center gap-3 lg:mt-14">
          <h3 className="font-hero text-xl font-bold tracking-[-.015em]">
            {L("More from Mashariki Life", "Mashariki Life 更多业务")}
          </h3>
          <span className="rounded-full bg-[var(--c-surface-2)] px-2.5 py-0.5 text-xs font-semibold text-[var(--c-muted)]">
            {MORE.length}
          </span>
        </div>

        <ul className="mt-4 grid gap-3.5 md:grid-cols-2 md:gap-5 lg:mt-8 min-[75rem]:grid-cols-3">
          {MORE.map(({ slug, icon: Icon, title, desc, alt, image, href }, i) => (
            <li key={slug} className="flex">
              <Rise className="flex w-full" delay={i * 0.04}>
                <Link
                  href={href}
                  className="ps-card flex w-full items-center gap-4 rounded-[22px] border border-[var(--c-border)] bg-[var(--c-surface)] p-2.5"
                >
                  <span className="relative h-[84px] w-[84px] shrink-0 overflow-hidden rounded-2xl">
                    <SiteImage
                      src={image}
                      alt={L(...alt)}
                      sizes="84px"
                      className="ps-thumb h-full w-full object-cover"
                    />
                    <span className="absolute left-1.5 top-1.5 grid h-[30px] w-[30px] place-items-center rounded-[10px] border border-white/20 bg-[#0b1512]/50 text-white backdrop-blur-[14px]">
                      <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                    </span>
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="text-[15px] font-semibold leading-tight">{L(...title)}</span>
                    <span className="text-[13px] leading-normal text-[var(--c-muted)]">
                      {L(...desc)}
                    </span>
                  </span>
                  <span className="ps-card__arrow mr-1 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--c-surface-2)]">
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </span>
                </Link>
              </Rise>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
