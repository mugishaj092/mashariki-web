// Projects shown in "Selected work" on the home page. Titles and summaries still need the
// team's sign-off, and the photos are stand-ins until there are real project photos.
// Add client names, places, years or figures only once the company has confirmed them.
import batteryStorage from "@/assets/images/hero/battery-storage.webp";
import landscapeGarden from "@/assets/images/hero/landscape-garden.webp";
import ledFacade from "@/assets/images/hero/led-facade.webp";
import rooftopHome from "@/assets/images/hero/solar-rooftop-home.webp";
import streetLights from "@/assets/images/hero/solar-street-lights.webp";
import type { Bi } from "@/lib/brand-pages";

export type ProjectCategory =
  "led-displays" | "lighting" | "solar-storage" | "smart-city" | "corporate";

export type HomeProject = {
  slug: string;
  title: Bi;
  category: ProjectCategory;
  summary: Bi;
  /** Hero card only. */
  description?: Bi;
  /** Hero card only. */
  scope?: Bi[];
  image: { src: string; alt: Bi };
  /** There are no project pages yet, so each card opens the closest service page. */
  href: string;
  featuredOnHome: boolean;
  hero?: boolean;
  order: number;
};

export const PROJECTS: HomeProject[] = [
  {
    slug: "media-facade-led",
    title: { en: "Media facade & architectural LED", zh: "媒体立面与建筑 LED" },
    category: "led-displays",
    summary: { en: "Building-scale LED facades.", zh: "楼宇级 LED 立面。" },
    description: {
      en: "Building-scale LED facades and architectural lighting that turn towers into landmarks after dark.",
      zh: "楼宇级 LED 立面与建筑照明，让高楼在夜间成为地标。",
    },
    scope: [
      { en: "Outdoor LED", zh: "户外 LED" },
      { en: "Architectural lighting", zh: "建筑照明" },
      { en: "Design & install", zh: "设计与安装" },
    ],
    image: {
      src: ledFacade.src,
      alt: {
        en: "Green LED media facade on a building at night",
        zh: "夜间楼宇上的绿色 LED 媒体立面",
      },
    },
    href: "/led-displays",
    featuredOnHome: true,
    hero: true,
    order: 1,
  },
  {
    slug: "urban-night-lighting",
    title: { en: "Urban night lighting master plan", zh: "城市夜景照明总体规划" },
    category: "lighting",
    summary: {
      en: "Waterfront, park and city nightscape lighting.",
      zh: "滨水、公园与城市夜景照明。",
    },
    image: {
      src: landscapeGarden.src,
      alt: { en: "Lit palm trees and paths beside water at night", zh: "夜间水边亮灯的棕榈与步道" },
    },
    href: "/projects",
    featuredOnHome: true,
    order: 2,
  },
  {
    slug: "smart-city-network",
    title: { en: "Smart city power & data network", zh: "智慧城市电力与数据网络" },
    category: "smart-city",
    summary: { en: "Smart street lights with remote monitoring.", zh: "支持远程监控的智慧路灯。" },
    image: {
      src: streetLights.src,
      alt: {
        en: "Solar street lights along a hillside road at dusk",
        zh: "黄昏山路旁的太阳能路灯",
      },
    },
    href: "/products?category=street-traffic-lights",
    featuredOnHome: true,
    order: 3,
  },
  {
    slug: "headquarters-kigali",
    title: { en: "Mashariki Life headquarters, Kigali", zh: "Mashariki Life 基加利总部" },
    category: "corporate",
    summary: { en: "Our three-floor showroom in Muhima.", zh: "我们位于 Muhima 的三层展厅。" },
    image: {
      src: "/images/hq-building.jpg",
      alt: {
        en: "Front of the Mashariki Life building in Muhima",
        zh: "Muhima 的 Mashariki Life 大楼正面",
      },
    },
    href: "/#showroom",
    featuredOnHome: true,
    order: 4,
  },
  {
    slug: "utility-battery-storage",
    title: { en: "Utility battery energy storage", zh: "公用事业级电池储能" },
    category: "solar-storage",
    summary: { en: "Grid-scale LiFePO4 storage systems.", zh: "电网级磷酸铁锂储能系统。" },
    image: {
      src: batteryStorage.src,
      alt: { en: "Battery storage units with a green status light", zh: "带绿色指示灯的储能电池" },
    },
    href: "/products?category=solar-energy-storage",
    featuredOnHome: true,
    order: 5,
  },
  {
    slug: "residential-solar",
    title: { en: "Residential solar PV system", zh: "户用光伏系统" },
    category: "solar-storage",
    summary: {
      en: "Rooftop solar with hybrid inverter & storage.",
      zh: "屋顶光伏配混合逆变器与储能。",
    },
    image: {
      src: rooftopHome.src,
      alt: { en: "House with rooftop solar panels at sunset", zh: "日落时屋顶装有光伏板的住宅" },
    },
    href: "/solutions",
    featuredOnHome: true,
    order: 6,
  },
];
