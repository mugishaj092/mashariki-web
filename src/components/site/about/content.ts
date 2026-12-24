import solarCanopy from "@/assets/images/hero/solar-canopy.webp";
import landscapeGarden from "@/assets/images/hero/landscape-garden.webp";
import livingLighting from "@/assets/images/hero/living-lighting.webp";
import streetLights from "@/assets/images/hero/solar-street-lights.webp";
import ledFacade from "@/assets/images/hero/led-facade.webp";
import batteryStorage from "@/assets/images/hero/battery-storage.webp";
import rooftopHome from "@/assets/images/hero/solar-rooftop-home.webp";
import {
  Award,
  HardHat,
  Layers,
  Leaf,
  Package,
  PenLine,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { BRAND_LOGOS, type Bi } from "@/lib/brand-pages";

export { DIRECTIONS_URL } from "@/components/site/contact/links";

/** The showroom photo; the original is 1920 px wide. */
export const SHOWROOM_PHOTO = "/images/hq-building.jpg";
export const SHOWROOM_ALT: Bi = {
  en: "Mashariki Life showroom building on KN 89 St, Muhima, Kigali",
  zh: "位于基加利 Muhima KN 89 St 的 Mashariki Life 展厅大楼",
};

export const THINDA_COLOR = "#D62828";
export const THINKO_COLOR = "#F59E0B";

export const FACTS: { n: number; label: Bi; sub: Bi }[] = [
  {
    n: 8,
    label: { en: "East African countries", zh: "东非国家" },
    sub: { en: "Served from our Kigali headquarters", zh: "由基加利总部提供服务" },
  },
  {
    n: 3,
    label: { en: "Core business segments", zh: "核心业务板块" },
    sub: {
      en: "Green Energy · Landscape Lighting · Premium Home Living",
      zh: "绿色能源 · 景观照明 · 品质家居",
    },
  },
  {
    n: 2,
    label: { en: "Companies, one group", zh: "两家公司，一个集团" },
    sub: { en: "Thinda and Thinko, merged", zh: "Thinda 与 Thinko 合并" },
  },
  {
    n: 3,
    label: { en: "Showroom floors", zh: "展厅楼层" },
    sub: { en: "KN 89 St, No. 19, Muhima", zh: "KN 89 St 19 号，Muhima" },
  },
];

export const SEGMENTS = [
  {
    href: "/solutions",
    image: solarCanopy.src,
    title: { en: "Green Energy", zh: "绿色能源" },
    desc: {
      en: "Solar PV, storage and hybrid systems for homes, businesses and utilities.",
      zh: "面向家庭、企业和公用事业的光伏、储能与混合系统。",
    },
    link: { en: "Explore green energy", zh: "了解绿色能源" },
  },
  {
    href: "/projects",
    image: landscapeGarden.src,
    title: { en: "Landscape Lighting", zh: "景观照明" },
    desc: {
      en: "Urban, park & waterfront lighting design and construction.",
      zh: "城市、公园与滨水照明的设计与施工。",
    },
    link: { en: "Explore landscape lighting", zh: "了解景观照明" },
  },
  {
    href: "/products",
    image: livingLighting.src,
    title: { en: "Premium Home Living", zh: "品质家居" },
    desc: {
      en: "Premium home materials, finishes and smart living solutions.",
      zh: "优质家居材料、饰面与智能生活方案。",
    },
    link: { en: "Explore premium home living", zh: "了解品质家居" },
  },
];

export const PROCESS = [
  {
    icon: Package,
    title: { en: "Product supply", zh: "产品供应" },
    sub: { en: "Authorised top-tier brands", zh: "授权一线品牌" },
  },
  {
    icon: PenLine,
    title: { en: "Solution design", zh: "方案设计" },
    sub: { en: "Customised to your site", zh: "按您的场地定制" },
  },
  {
    icon: HardHat,
    title: { en: "Engineering construction", zh: "工程施工" },
    sub: { en: "Installation & build-out", zh: "安装与建设" },
  },
  {
    icon: TrendingUp,
    title: { en: "Investment & operation", zh: "投资与运营" },
    sub: { en: "Long-term partnership", zh: "长期合作" },
  },
];

export interface Company {
  key: "thinda" | "thinko";
  logo: string;
  color: string;
  name: string;
  title: Bi;
  photos: { src: string; alt: Bi }[];
  desc: Bi;
  services: Bi[];
  details: { label: Bi; text: Bi }[];
}

export const COMPANIES: Company[] = [
  {
    key: "thinda",
    logo: BRAND_LOGOS.thinda,
    color: THINDA_COLOR,
    name: "Thinda",
    title: { en: "Landscape Lighting Specialists", zh: "景观照明专家" },
    photos: [
      {
        src: streetLights.src,
        alt: {
          en: "Solar street lights along a hillside road at dusk",
          zh: "黄昏山路旁的太阳能路灯",
        },
      },
      {
        src: ledFacade.src,
        alt: {
          en: "Building facade lit with green LED lighting",
          zh: "绿色 LED 灯光点亮的建筑立面",
        },
      },
    ],
    desc: {
      en: "Founded in Rwanda, Thinda provides complete landscape lighting services — from design to maintenance.",
      zh: "Thinda 成立于卢旺达，提供从设计到维护的完整景观照明服务。",
    },
    services: [
      { en: "Lighting Design", zh: "照明设计" },
      { en: "Lighting Fixtures & Display Screens", zh: "灯具与显示屏" },
      { en: "Smart Infrastructure", zh: "智能基础设施" },
      { en: "Green Energy", zh: "绿色能源" },
      { en: "Power Supply & Distribution", zh: "供配电" },
      { en: "Construction Engineering", zh: "施工工程" },
    ],
    details: [
      {
        label: { en: "Business value", zh: "业务价值" },
        text: {
          en: "Customised green lighting solutions with clear figures: power consumption, operating cost savings, payback period and investment & operation models.",
          zh: "定制绿色照明方案，数据清晰：用电量、运营成本节省、投资回收期以及投资与运营模式。",
        },
      },
      {
        label: { en: "Scope of work", zh: "工作范围" },
        text: {
          en: "Urban nightscape illumination, roadway lighting, architectural landscape lighting, and park & commercial complex lighting upgrades.",
          zh: "城市夜景亮化、道路照明、建筑景观照明，以及公园和商业综合体照明升级。",
        },
      },
    ],
  },
  {
    key: "thinko",
    logo: BRAND_LOGOS.thinko,
    color: THINKO_COLOR,
    name: "Thinko",
    title: { en: "Smart & Green Energy Systems", zh: "智能绿色能源系统" },
    photos: [
      {
        src: batteryStorage.src,
        alt: { en: "Home battery storage unit in a dark utility room", zh: "家用储能电池柜" },
      },
      {
        src: rooftopHome.src,
        alt: {
          en: "Home with rooftop solar panels in the Rwandan hills",
          zh: "卢旺达山间的屋顶太阳能住宅",
        },
      },
    ],
    desc: {
      en: "Established in Rwanda, Thinko New Green Energy integrates green energy with smart city infrastructure.",
      zh: "Thinko 新绿色能源成立于卢旺达，将绿色能源与智慧城市基础设施融为一体。",
    },
    services: [
      { en: "Solar Energy Storage Products", zh: "太阳能储能产品" },
      { en: "Residential Solar Systems", zh: "家用太阳能系统" },
      { en: "Eco-Friendly Home Lighting", zh: "环保家居照明" },
      { en: "C&I Green Power Grids", zh: "工商业绿色电网" },
      { en: "New Energy Vehicles & Charging", zh: "新能源车与充电" },
      { en: "Green Power Engineering", zh: "绿色电力工程" },
    ],
    details: [
      {
        label: { en: "Value proposition", zh: "价值主张" },
        text: {
          en: "Full-scenario, low-carbon and cost-effective green energy for homes and businesses — solar PV & storage, eco lighting, EVs and charging.",
          zh: "面向家庭和企业的全场景、低碳且高性价比的绿色能源——光伏与储能、环保照明、电动车与充电。",
        },
      },
      {
        label: { en: "Ecosystem integration", zh: "生态整合" },
        text: {
          en: "Integrated solar-storage-charging technology, unifying manufacturing partners and smart management systems for local end-to-end service.",
          zh: "光储充一体化技术，整合制造伙伴与智能管理系统，提供本地端到端服务。",
        },
      },
    ],
  },
];

export const VALUES = [
  {
    icon: Award,
    title: { en: "Official authorised distribution", zh: "官方授权分销" },
    text: {
      en: "Authorised distribution rights for a full line-up of top-tier brands.",
      zh: "拥有全系列一线品牌的授权分销权。",
    },
  },
  {
    icon: ShieldCheck,
    title: { en: "Full-lifecycle quality control", zh: "全生命周期质量控制" },
    text: {
      en: "Strict quality checks at every stage, from sourcing to after-sales.",
      zh: "从采购到售后，每个环节严格把关。",
    },
  },
  {
    icon: Layers,
    title: { en: "End-to-end services", zh: "端到端服务" },
    text: {
      en: "Product supply, solution design, construction, investment and operation.",
      zh: "产品供应、方案设计、工程施工、投资与运营。",
    },
  },
  {
    icon: Leaf,
    title: { en: "Green urbanisation", zh: "绿色城镇化" },
    text: {
      en: "Green technology that powers cities and raises living standards.",
      zh: "以绿色科技驱动城市发展，提升生活水平。",
    },
  },
];

export const HERO_PHOTOS = [
  {
    src: solarCanopy.src,
    alt: { en: "Solar canopy over a car park at sunset", zh: "日落时停车场上方的太阳能车棚" },
  },
  {
    src: landscapeGarden.src,
    alt: { en: "Landscape-lit garden and pool at night", zh: "夜晚亮化的花园与泳池" },
  },
];
