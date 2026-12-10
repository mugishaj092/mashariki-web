// Home page content taken from the Mashariki Life company profile.
import type { Bi } from "@/lib/brand-pages";

export const SECTORS = {
  eyebrow: { en: "What we do", zh: "核心业务" },
  title: { en: "Three core business sectors.", zh: "三大核心业务板块。" },
  subtitle: {
    en: "Product sales, solution design, project construction, and investment and operation: a full industry chain for East Africa.",
    zh: "涵盖产品销售、方案设计、工程施工、投资运营的全产业链服务，服务东非。",
  },
  learnMore: { en: "Learn more", zh: "了解更多" },
  items: [
    {
      to: "/solutions",
      image: "/images/green-energy-solar.jpg",
      name: { en: "Green Energy", zh: "绿色能源" },
      text: {
        en: "One-stop green energy solutions: supply, customized design, installation and maintenance of residential, commercial and industrial PV and energy storage systems, plus new energy vehicles and electric motorcycles.",
        zh: "一站式绿色能源整体解决方案：户用、工商业光伏与储能系统的产品供应、定制化方案设计、安装施工及运维服务，并提供新能源汽车与电动摩托车。",
      },
    },
    {
      to: "/projects",
      image: "/images/urban-night-waterfront.jpg",
      name: { en: "Landscape Lighting", zh: "景观照明" },
      text: {
        en: "A full-cycle landscape lighting service: professional design, product supply, construction and after-sales maintenance for urban nightscape, road and architectural lighting.",
        zh: "景观照明全流程服务：专业的方案设计、产品供货、工程施工与后期运维，涵盖城市夜景亮化、道路照明与建筑景观照明。",
      },
    },
    {
      to: "/products",
      image: "/images/luxury_vanity_suite.jpg",
      name: { en: "Quality Home", zh: "品质家居" },
      text: {
        en: "High-quality home products selected from China: home lamps, decoration materials, bathroom products and household appliances, on a one-stop local procurement platform.",
        zh: "甄选源自中国的高品质家居产品：精品家居灯具、全屋家装建材、卫浴产品与家用生活电器，搭建一站式本土家居采购平台。",
      },
    },
  ] as { to: "/solutions" | "/projects" | "/products"; image: string; name: Bi; text: Bi }[],
};

export const SHOWROOM = {
  eyebrow: { en: "Visit the showroom", zh: "参观展厅" },
  title: { en: "Three floors in Kigali.", zh: "基加利三层展厅。" },
  address: {
    en: "KN 89 St, No. 19, Muhima, Nyarugenge, Kigali, Rwanda",
    zh: "卢旺达基加利 Nyarugenge 区 Muhima，KN 89 St 19 号",
  },
  directions: { en: "Get directions", zh: "查看路线" },
  mapUrl: "https://maps.app.goo.gl/ui2Ue5inixXUDiXMA",
  floors: [
    {
      level: "1F",
      name: { en: "Green Energy & LED Display Screens", zh: "绿色能源 + LED 显示屏专区" },
      text: {
        en: "PV panels, energy storage systems and solar lights, with indoor and outdoor LED display screens on show.",
        zh: "光伏板、储能系统、太阳能灯具；室内外 LED 显示屏展示。",
      },
    },
    {
      level: "2F",
      name: { en: "Home Lifestyle & Indoor & Outdoor Lighting Zone", zh: "居家生活 + 室内外灯具专区" },
      text: {
        en: "Ceiling lamps, pendant lamps, downlights and spotlights; garden lights, underground lights, wall washers and linear lights; floor tiles, flooring and bathroom fixtures.",
        zh: "吸顶灯、吊灯、筒灯、射灯；庭院灯、地插灯、洗墙灯、线条灯；地砖、地板、卫浴等家装材料。",
      },
    },
    {
      level: "3F",
      name: { en: "Comprehensive Service Area", zh: "综合服务区" },
      text: {
        en: "One-stop solutions for design, construction and procurement; design and business consultations.",
        zh: "设计、施工、采购一站式解决方案；设计与商业洽谈。",
      },
    },
  ] as { level: string; name: Bi; text: Bi }[],
};
