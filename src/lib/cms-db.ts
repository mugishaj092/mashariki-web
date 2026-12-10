import { NEWS, JOBS } from "./content";
import { IMG } from "./images";
import type { SupabaseClient } from "@supabase/supabase-js";
import { getSupabase, SUPABASE_URL } from "./supabase";

export interface NewsItem {
  id: string;
  slug: string;
  title: string;
  titleZh?: string;
  category: string;
  categoryZh?: string;
  date: string;
  author: string;
  excerpt: string;
  excerptZh?: string;
  content: string;
  contentZh?: string;
  image: string;
  published: boolean;
  createdAt: string;
}

export interface JobItem {
  id: string;
  slug: string;
  title: string;
  titleZh?: string;
  department: string;
  departmentZh?: string;
  location: string;
  locationZh?: string;
  type: string;
  experience: string;
  description: string;
  descriptionZh?: string;
  responsibilities: string[];
  requirements: string[];
  published: boolean;
  createdAt: string;
}

export interface ProductItemCMS {
  id: string;
  name: string;
  nameZh: string;
  category: string;
  categoryZh: string;
  categoryKey: string;
  modes: ("buy" | "rent")[];
  image: string;
  gallery?: string[];
  tagline: string;
  taglineZh: string;
  description: string;
  descriptionZh: string;
  badge?: string;
  badgeZh?: string;
  specs: { label: string; labelZh?: string; value: string; valueZh?: string }[];
  features: string[];
  featuresZh?: string[];
  published: boolean;
  createdAt: string;
}

export interface HeroSlideCMS {
  id: string;
  src: string;
  alt: string;
  title: string;
  subtitle: string;
  order: number;
  active: boolean;
}

export interface SubscriberItem {
  id: string;
  email: string;
  name?: string;
  status: "active" | "unsubscribed";
  subscribedAt: string;
}

export interface EmailLogItem {
  id: string;
  subject: string;
  preview: string;
  triggerType: "news" | "career" | "broadcast" | "test";
  recipientCount: number;
  recipients: string[];
  status: "sent" | "logged" | "failed";
  error?: string;
  sentAt: string;
}

export interface SiteSettingsCMS {
  hero_slides: HeroSlideCMS[];
  admin_notification_email?: string;
  showroom_address?: string;
}

export interface CMSData {
  news: NewsItem[];
  careers: JobItem[];
  products: ProductItemCMS[];
  settings: SiteSettingsCMS;
  subscribers: SubscriberItem[];
  email_logs: EmailLogItem[];
}

export const INITIAL_HERO_SLIDES: HeroSlideCMS[] = [
  {
    id: "slide-1",
    src: "/images/hq-building.jpg",
    alt: "Mashariki Life Headquarters and Infrastructure",
    title: "Powering East Africa With Intelligent Infrastructure",
    subtitle: "Turnkey LED screen displays, smart municipal lighting, and utility-scale solar.",
    order: 0,
    active: true,
  },
  {
    id: "slide-2",
    src: "/images/city-led-aerial.jpg",
    alt: "Kigali City LED lighting and infrastructure",
    title: "Broadcast-Grade LED Screens & Event Lighting",
    subtitle: "Flexible procurement & rental across Rwanda and the Great Lakes region.",
    order: 1,
    active: true,
  },
  {
    id: "slide-3",
    src: "/images/concert-stage.jpg",
    alt: "Concert stage and event production",
    title: "Clean Energy Storage & Commercial Solar",
    subtitle: "Advanced LiFePO4 batteries, hybrid inverters, and high-efficiency PV arrays.",
    order: 2,
    active: true,
  },
  {
    id: "slide-4",
    src: "/images/solar-parking-canopy.jpg",
    alt: "Solar energy canopy and storage infrastructure",
    title: "Sustainable Urban Architecture",
    subtitle: "Bespoke vanity engineering, smart mirrors, and green municipal installations.",
    order: 3,
    active: true,
  },
];

export function getInitialNews(): NewsItem[] {
  return NEWS.map((n, i) => ({
    id: `news-${i + 1}`,
    slug: n.slug,
    title: n.title,
    titleZh: n.title,
    category: n.category,
    categoryZh:
      (
        {
          Corporate: "企业动态",
          Projects: "重点工程",
          Technology: "技术创新",
          Events: "活动",
          Partnerships: "合作伙伴",
        } as Record<string, string>
      )[n.category] ?? n.category,
    date: n.date,
    author: "Mashariki Editorial",
    excerpt: n.excerpt,
    excerptZh: n.excerpt,
    content:
      n.excerpt +
      "\n\nFull coverage, technical documentation, and project commissioning data are verified by Mashariki Life engineering headquarters in Kigali, Rwanda.",
    contentZh:
      n.excerpt +
      "\n\n详细技术文档与项目交付报告已由 Mashariki Life 卢旺达基加利工程总部归档备案。",
    image: [
      IMG.cityNightAerial,
      IMG.mashariki,
      IMG.solarHomeDiagram,
      IMG.batteryStorage,
      IMG.stadiumAerial,
      IMG.smartCityDiagram,
    ][i % 6],
    published: true,
    createdAt: new Date(n.date).toISOString(),
  }));
}

export function getInitialCareers(): JobItem[] {
  return JOBS.map((j, i) => ({
    id: `job-${i + 1}`,
    slug: j.slug,
    title: j.title,
    titleZh: j.title,
    department: (j as { department?: string }).department ?? j.team,
    departmentZh:
      (
        {
          Engineering: "工程技术部",
          Operations: "运营管理部",
          Sales: "市场与销售部",
        } as Record<string, string>
      )[(j as { department?: string }).department ?? j.team] ??
      ((j as { department?: string }).department ?? j.team),
    location: j.location,
    locationZh: j.location === "Kigali, Rwanda" ? "卢旺达 · 基加利" : j.location,
    type: j.type,
    experience: "3+ years relevant engineering or management experience",
    description: ((j as { description?: string }).description ?? ""),
    descriptionZh: ((j as { description?: string }).description ?? ""),
    responsibilities: [
      "Lead technical design and specification compliance for major East African infrastructure projects.",
      "Collaborate cross-functionally with factory partners, logistics teams, and field technicians.",
      "Ensure adherence to international quality standards, safety protocols, and client timelines.",
    ],
    requirements: [
      "Degree in Engineering, Project Management, Business, or related discipline.",
      "Demonstrated track record delivering complex commercial or municipal projects.",
      "Fluency in English (French, Swahili, or Kinyarwanda is a strong plus).",
    ],
    published: true,
    createdAt: new Date().toISOString(),
  }));
}

export function getInitialProducts(): ProductItemCMS[] {
  return [
    {
      id: "p29-led-screen",
      name: "Ultra-HD 2.5mm Indoor Stage & Event LED Screen",
      nameZh: "超高清 2.5mm 室内舞台与活动 LED 显示大屏",
      category: "LED Display Screens",
      categoryZh: "LED 显示大屏",
      categoryKey: "led-screens",
      modes: ["buy", "rent"],
      image: "/images/concert-stage.jpg",
      gallery: [
        "/images/concert-stage.jpg",
        "/images/IMG_1779.PNG",
      ],
      tagline: "Die-cast magnesium cabinet with 3840Hz ultra-smooth refresh rate",
      taglineZh: "压铸镁合金轻量箱体，3840Hz超高刷新率与无缝弧形拼接",
      description:
        "Broadcast-grade indoor LED display engineered for concerts, corporate conferences, church sanctuaries, and broadcast studios.",
      descriptionZh: "广电级室内专业大屏，适用于大型演唱会、峰会论坛、教堂崇拜及演播厅。",
      badge: "Most Popular Rental",
      badgeZh: "热门租赁",
      specs: [
        { label: "Pixel Pitch", labelZh: "像素间距", value: "2.5 mm", valueZh: "2.5 mm" },
        { label: "Refresh Rate", labelZh: "刷新率", value: "3,840 Hz", valueZh: "3,840 Hz" },
        { label: "Brightness", labelZh: "显示亮度", value: "1,200 nits", valueZh: "1,200 nits" },
        {
          label: "Cabinet Weight",
          labelZh: "箱体重量",
          value: "7.5 kg / panel",
          valueZh: "7.5 kg / 块",
        },
      ],
      features: [
        "Curvable angle lock mechanism (-5° to +10° convex/concave)",
        "NovaStar A8s receiver card with full HDR10 calibration",
        "Silent fanless cooling architecture for live studios",
      ],
      featuresZh: [
        "支持 -5° 至 +10° 凸凹弧形快速角度锁拼装",
        "搭载 NovaStar A8s 顶尖接收卡，支持 HDR10 逐点校准",
        "录音棚级静音无风扇被动散热结构设计",
      ],
      published: true,
      createdAt: new Date().toISOString(),
    },
    {
      id: "stadium-outdoor-led",
      name: "Perimeter & Arena Outdoor Waterproof LED Video Wall (4.8mm)",
      nameZh: "体育场馆与户外高亮防水 LED 视频墙 (4.8mm)",
      category: "LED Display Screens",
      categoryZh: "LED 显示大屏",
      categoryKey: "led-screens",
      modes: ["buy", "rent"],
      image: "/images/IMG_1779.PNG",
      gallery: ["/images/IMG_1779.PNG"],
      tagline: "IP65 weatherproof, 5,500 nits ultra-bright sunlight legibility",
      taglineZh: "IP65 全天候防护，5,500 尼特强光下清晰可见",
      description:
        "Heavy-duty outdoor video wall tailored for sports stadiums, music festivals, public fan parks, and outdoor advertising.",
      descriptionZh:
        "专为体育场馆、露天音乐节、户外商业广场打造的工业级大屏，能抵御热带暴雨与强紫外线日照环境。",
      badge: "Heavy Duty",
      badgeZh: "重载防护",
      specs: [
        {
          label: "Ingress Rating",
          labelZh: "防护等级",
          value: "IP65 Front & Rear",
          valueZh: "前后双面 IP65",
        },
        { label: "Brightness", labelZh: "亮度", value: "5,500 nits", valueZh: "5,500 nits" },
        {
          label: "Viewing Angle",
          labelZh: "可视角度",
          value: "140° H / 120° V",
          valueZh: "水平 140° / 垂直 120°",
        },
        { label: "Pixel Pitch", labelZh: "点间距", value: "4.8 mm", valueZh: "4.8 mm" },
      ],
      features: [
        "Ultra-high contrast black SMD LEDs with anti-glare masks",
        "Wind-load certified aluminum scaffolding mounts",
        "Redundant signal and power loop backup",
      ],
      published: true,
      createdAt: new Date().toISOString(),
    },
    {
      id: "hybrid-solar-inverter",
      name: "Stackable Residential Solar Hybrid Inverter & Storage System (Model TOP-JC2048)",
      nameZh: "堆叠式户用光储一体系统 (TOP-JC2048 / 5kW 逆变器 + 6kW 光伏输入)",
      category: "Solar & Energy Storage",
      categoryKey: "solar-storage",
      categoryZh: "太阳能与储能系统",
      modes: ["buy"],
      image: "/images/solar-home-diagram.jpg",
      tagline: "Integrated 5kW pure sine inverter, 6000W MPPT solar input & stackable LiFePO4",
      taglineZh: "集成 5kW 纯正弦波逆变器，6000W 双向 MPPT 光伏输入，支持4组电池堆叠",
      description:
        "All-in-one residential energy storage and solar hybrid system developed by Hubei Top Electric Power.",
      descriptionZh:
        "拓普电力官方研发的高集成度户用光储一体系统，为家庭和别墅提供全天候不间断绿色供电。",
      badge: "Energy Efficient",
      badgeZh: "清洁能源",
      specs: [
        {
          label: "Inverter Output",
          labelZh: "逆变额定功率",
          value: "5,000W Rated / 6,000W Peak",
          valueZh: "额定 5,000W / 峰值 6,000W",
        },
        {
          label: "Max PV Input",
          labelZh: "最大光伏输入",
          value: "6,000W (120~450Vdc)",
          valueZh: "6,000W (120~450Vdc)",
        },
        {
          label: "MPPT Efficiency",
          labelZh: "MPPT 跟踪效率",
          value: "99.99% Efficiency",
          valueZh: "99.99% 动态跟踪",
        },
        {
          label: "Battery Chemistry",
          labelZh: "电芯材质",
          value: "Grade-A LiFePO4 (6,000+ Cycles)",
          valueZh: "A级磷酸铁锂 (6,000次以上循环)",
        },
      ],
      features: [
        "Integrated 6000W solar MPPT charger and 5000W pure sine wave inverter",
        "Supports up to 4 stackable 51.2V LiFePO4 battery modules (up to 20.48 kWh)",
        "Full-featured LCD display and intelligent cloud telemetry monitoring",
      ],
      published: true,
      createdAt: new Date().toISOString(),
    },
    {
      id: "stage-moving-head-beam",
      name: "Professional 380W Moving Head Beam / Spot / Wash Stage Light",
      nameZh: "专业 380W 三合一摇头光束灯 (Beam / Spot / Wash)",
      category: "Stage & Event Lighting",
      categoryKey: "stage-events",
      categoryZh: "舞台与演出灯光",
      modes: ["buy", "rent"],
      image: "/images/stage-moving-light.jpg",
      tagline: "Razor-sharp 2.5° aerial beams, 16-facet prism, and rich color wheels",
      taglineZh: "2.5° 锐利空中光束，16棱镜多层叠加与丰富图案轮效果",
      description:
        "Industry-standard moving head fixture for live music concerts, indoor stadiums, weddings, and worship centers.",
      descriptionZh: "主流演唱会、剧场剧院、大型婚礼及演播室必备的重磅电脑摇头灯。",
      badge: "Event Essential",
      badgeZh: "演出必备",
      specs: [
        {
          label: "Lamp Source",
          labelZh: "光源类型",
          value: "380W High-Intensity Discharge",
          valueZh: "380W 高亮度气体放电灯",
        },
        {
          label: "Beam Angle",
          labelZh: "光束角度",
          value: "2.5° - 38° Linear Zoom",
          valueZh: "2.5° - 38° 线性变焦",
        },
        {
          label: "DMX Channels",
          labelZh: "控制通道",
          value: "16 / 20 Channels",
          valueZh: "16 / 20 标准 DMX 通道",
        },
      ],
      features: [
        "Bi-directional rotating 8-facet and 16-facet layered prisms",
        "17 Fixed gobos + 7 rotating glass gobos with shake effect",
        "Ultra-quiet high-speed three-phase pan and tilt motors",
      ],
      published: true,
      createdAt: new Date().toISOString(),
    },
    {
      id: "bathroom-25t-smart-mirror-cabinet",
      name: "25T Series Smart Mirror Cabinet with Anti-Fog LED",
      nameZh: "25T 系列子午灰智能防雾LED镜柜组合",
      category: "Bathroom & Sanitary Ware",
      categoryKey: "bathroom-home",
      categoryZh: "卫浴家居与岩板定制",
      modes: ["buy"],
      image: "/images/vanity_cabinet_grey.jpg",
      tagline: "Meridian Grey finish, 25T-60, 25T-70, 25T-80 smart touch mirror cabinet",
      taglineZh: "子午灰奢雅质感，25T-60、25T-70、25T-80 智能触控大容量收纳",
      description:
        "Engineered luxury smart mirror cabinet with full-coverage electrical PET heating film for instantaneous defogging.",
      descriptionZh:
        "精工级子午灰高端智能浴室镜柜，配备高分子微晶防雾膜与环形护肤美妆三色 LED 补光带。",
      badge: "Smart Defog",
      badgeZh: "智能防雾",
      specs: [
        {
          label: "Finish & Color",
          labelZh: "表面质感",
          value: "Meridian Grey Matte Fluorocarbon Finish",
          valueZh: "子午灰哑光氟碳饰面",
        },
        {
          label: "Model Sizes",
          labelZh: "可选尺寸",
          value: "25T-60 (60cm) | 25T-70 (70cm) | 25T-80 (80cm)",
          valueZh: "25T-60 (60cm) | 25T-70 (70cm) | 25T-80 (80cm)",
        },
        {
          label: "Anti-Fog",
          labelZh: "防雾性能",
          value: "Integrated PET Low-Voltage Heating Defogger",
          valueZh: "集成 PET 低压安全电加热膜",
        },
      ],
      features: [
        "Instantaneous thermal defogging keeps mirror crystal clear after hot showers",
        "Hidden multi-tier cosmetic compartments with internal socket for shaver",
        "German-engineered soft-close hinges tested for over 100,000 cycles",
      ],
      published: true,
      createdAt: new Date().toISOString(),
    },
  ];
}

export function getInitialSubscribers(): SubscriberItem[] {
  // Real subscribers come from the footer form; never seed made-up addresses,
  // because broadcasts are sent to everyone in this list.
  return [];
}

export function createInitialCMSData(): CMSData {
  return {
    news: getInitialNews(),
    careers: getInitialCareers(),
    products: getInitialProducts(),
    settings: {
      hero_slides: INITIAL_HERO_SLIDES,
      admin_notification_email: "thindacoltd@gmail.com",
      showroom_address: "Mashariki Life Showroom, KG 7 Ave, Kigali, Rwanda",
    },
    subscribers: getInitialSubscribers(),
    email_logs: [],
  };
}

const STORAGE_KEY = "mashariki_cms_v1";

// Cache in memory for SSR and client consistency
let memoryCache: CMSData | null = null;

function getSupabaseClient(): SupabaseClient | null {
  return getSupabase();
}

// Tells the admin panel that a change was kept in this browser only and did not
// reach Supabase, so visitors will not see it.
export const CMS_SYNC_ERROR_EVENT = "mashariki_cms_sync_error";
function reportSyncError(label: string, reason: unknown): void {
  const message = reason instanceof Error ? reason.message : String(reason);
  console.warn(`Supabase ${label} failed:`, message);
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(CMS_SYNC_ERROR_EVENT, { detail: { label, message } }));
  }
}

// Columns of each Supabase table. Only these fields are sent, so an extra or
// outdated field in content saved in the browser cannot make an upload fail.
const TABLE_COLUMNS = {
  cms_news: ["id", "slug", "title", "titleZh", "category", "categoryZh", "date", "author", "excerpt", "excerptZh", "content", "contentZh", "image", "published", "createdAt"],
  cms_careers: ["id", "slug", "title", "titleZh", "department", "departmentZh", "location", "locationZh", "type", "experience", "description", "descriptionZh", "responsibilities", "requirements", "published", "createdAt"],
  cms_products: ["id", "name", "nameZh", "category", "categoryZh", "categoryKey", "modes", "image", "gallery", "tagline", "taglineZh", "description", "descriptionZh", "badge", "badgeZh", "specs", "features", "featuresZh", "published", "createdAt"],
} as const;

function forTable<T extends object>(table: keyof typeof TABLE_COLUMNS, row: T): Record<string, unknown> {
  const source = row as Record<string, unknown>;
  const out: Record<string, unknown> = {};
  for (const column of TABLE_COLUMNS[table]) if (source[column] !== undefined) out[column] = source[column];
  return out;
}

// supabase-js reports failures in the result instead of throwing; surface them.
function warnOnError(label: string, result: { error: { message: string } | null }): void {
  if (result.error) reportSyncError(label, result.error.message);
}

// Settings are publicly readable, so only these non-secret fields are ever stored.
function publicSettings(settings: SiteSettingsCMS): SiteSettingsCMS {
  return {
    hero_slides: settings.hero_slides,
    admin_notification_email: settings.admin_notification_email,
    showroom_address: settings.showroom_address,
  };
}

export function loadCMSData(): CMSData {
  if (typeof window === "undefined") {
    if (!memoryCache) memoryCache = createInitialCMSData();
    return memoryCache;
  }
  // The in-memory copy is always the newest. localStorage can hold an outdated copy when
  // the content (e.g. uploaded images) is too large for the browser to save.
  if (memoryCache) return memoryCache;

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      // Ensure all collections exist
      if (!parsed.news) parsed.news = getInitialNews();
      if (!parsed.careers) parsed.careers = getInitialCareers();
      if (!parsed.products) parsed.products = getInitialProducts();
      if (!parsed.settings) parsed.settings = { hero_slides: INITIAL_HERO_SLIDES };
      if (!parsed.settings.hero_slides || parsed.settings.hero_slides.length === 0) {
        parsed.settings.hero_slides = INITIAL_HERO_SLIDES;
      }
      if (!parsed.subscribers) parsed.subscribers = getInitialSubscribers();
      if (!parsed.email_logs) parsed.email_logs = [];
      memoryCache = parsed;
      return parsed;
    }
  } catch (err) {
    console.error("Error reading CMS storage:", err);
  }

  const initial = createInitialCMSData();
  saveCMSData(initial);
  memoryCache = initial;
  return initial;
}

export function saveCMSData(data: CMSData): void {
  memoryCache = data;
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (err) {
      // Usually the browser's storage quota; the page still updates from memory.
      console.error("Error writing CMS storage:", err);
    }
    window.dispatchEvent(new CustomEvent("mashariki_cms_change", { detail: data }));
  }
}

// Unified CMS Service API
export const cmsClient = {
  // Sync / Supabase connection status
  getSupabaseStatus(): { connected: boolean; url?: string } {
    return {
      connected: Boolean(getSupabaseClient()),
      url: SUPABASE_URL || undefined,
    };
  },

  // Admin dashboard: replace the browser's cached copy with what is in Supabase.
  // Content tables keep the local copy while they are still empty in the cloud.
  async pullFromSupabase(): Promise<boolean> {
    const client = getSupabaseClient();
    if (!client) return false;
    const [news, careers, products, subscribers, logs, settings] = await Promise.all([
      client.from("cms_news").select("*").order("date", { ascending: false }),
      client.from("cms_careers").select("*").order("createdAt", { ascending: false }),
      client.from("cms_products").select("*").order("createdAt", { ascending: false }),
      client.from("cms_subscribers").select("*").order("subscribedAt", { ascending: false }),
      client.from("cms_email_logs").select("*").order("sentAt", { ascending: false }).limit(200),
      client.from("cms_settings").select("settings").eq("id", "site_config").maybeSingle(),
    ]);
    if (subscribers.error || logs.error) return false;

    const current = loadCMSData();
    const remoteSettings = settings.data?.settings as SiteSettingsCMS | undefined;
    saveCMSData({
      news: news.data?.length ? (news.data as NewsItem[]) : current.news,
      careers: careers.data?.length ? (careers.data as JobItem[]) : current.careers,
      products: products.data?.length ? (products.data as ProductItemCMS[]) : current.products,
      settings: remoteSettings?.hero_slides?.length
        ? publicSettings(remoteSettings)
        : publicSettings(current.settings),
      subscribers: subscribers.data as SubscriberItem[],
      email_logs: logs.data as EmailLogItem[],
    });
    return true;
  },

  // One-time upload of the content cached in this browser, so visitors see it too.
  async pushAllToSupabase(): Promise<{ ok: boolean; error?: string }> {
    const client = getSupabaseClient();
    if (!client) return { ok: false, error: "Supabase is not configured." };
    const current = loadCMSData();
    const results = await Promise.all([
      current.news.length ? client.from("cms_news").upsert(current.news.map((n) => forTable("cms_news", n))) : { error: null },
      current.careers.length ? client.from("cms_careers").upsert(current.careers.map((c) => forTable("cms_careers", c))) : { error: null },
      current.products.length
        ? client.from("cms_products").upsert(current.products.map((p) => forTable("cms_products", p)))
        : { error: null },
      client
        .from("cms_settings")
        .upsert({ id: "site_config", settings: publicSettings(current.settings) }),
    ]);
    const failed = results.find((r) => r.error);
    return failed?.error ? { ok: false, error: failed.error.message } : { ok: true };
  },

  // News
  async getNews(): Promise<NewsItem[]> {
    const client = getSupabaseClient();
    if (client) {
      try {
        const { data, error } = await client
          .from("cms_news")
          .select("*")
          .order("date", { ascending: false });
        if (!error && data && data.length > 0) return data as NewsItem[];
      } catch (e) {
        console.warn("Supabase getNews fallback to local:", e);
      }
    }
    return loadCMSData().news;
  },

  async saveNews(item: NewsItem): Promise<NewsItem> {
    const current = loadCMSData();
    const index = current.news.findIndex((n) => n.id === item.id);
    let updatedNews: NewsItem[];
    if (index >= 0) {
      updatedNews = [...current.news];
      updatedNews[index] = item;
    } else {
      updatedNews = [item, ...current.news];
    }
    saveCMSData({ ...current, news: updatedNews });

    const client = getSupabaseClient();
    if (!client) reportSyncError("news save", "Supabase is not connected in this browser.");
    if (client) {
      try {
        warnOnError("news save", await client.from("cms_news").upsert(forTable("cms_news", item)));
      } catch (e) {
        reportSyncError("news upsert", e);
      }
    }

    return item;
  },

  async deleteNews(id: string): Promise<boolean> {
    const current = loadCMSData();
    const updatedNews = current.news.filter((n) => n.id !== id);
    saveCMSData({ ...current, news: updatedNews });

    const client = getSupabaseClient();
    if (!client) reportSyncError("news delete", "Supabase is not connected in this browser.");
    if (client) {
      try {
        warnOnError("news delete", await client.from("cms_news").delete().eq("id", id));
      } catch (e) {
        reportSyncError("news delete", e);
      }
    }

    return true;
  },

  // Careers
  async getCareers(): Promise<JobItem[]> {
    const client = getSupabaseClient();
    if (client) {
      try {
        const { data, error } = await client
          .from("cms_careers")
          .select("*")
          .order("createdAt", { ascending: false });
        if (!error && data && data.length > 0) return data as JobItem[];
      } catch (e) {
        console.warn("Supabase getCareers fallback to local:", e);
      }
    }
    return loadCMSData().careers;
  },

  async saveCareer(item: JobItem): Promise<JobItem> {
    const current = loadCMSData();
    const index = current.careers.findIndex((c) => c.id === item.id);
    let updatedCareers: JobItem[];
    if (index >= 0) {
      updatedCareers = [...current.careers];
      updatedCareers[index] = item;
    } else {
      updatedCareers = [item, ...current.careers];
    }
    saveCMSData({ ...current, careers: updatedCareers });

    const client = getSupabaseClient();
    if (!client) reportSyncError("career save", "Supabase is not connected in this browser.");
    if (client) {
      try {
        warnOnError("career save", await client.from("cms_careers").upsert(forTable("cms_careers", item)));
      } catch (e) {
        reportSyncError("career upsert", e);
      }
    }

    return item;
  },

  async deleteCareer(id: string): Promise<boolean> {
    const current = loadCMSData();
    const updatedCareers = current.careers.filter((c) => c.id !== id);
    saveCMSData({ ...current, careers: updatedCareers });

    const client = getSupabaseClient();
    if (!client) reportSyncError("career delete", "Supabase is not connected in this browser.");
    if (client) {
      try {
        warnOnError("career delete", await client.from("cms_careers").delete().eq("id", id));
      } catch (e) {
        reportSyncError("career delete", e);
      }
    }

    return true;
  },

  // Products
  async getProducts(): Promise<ProductItemCMS[]> {
    const client = getSupabaseClient();
    if (client) {
      try {
        const { data, error } = await client
          .from("cms_products")
          .select("*")
          .order("createdAt", { ascending: false });
        if (!error && data && data.length > 0) return data as ProductItemCMS[];
      } catch (e) {
        console.warn("Supabase getProducts fallback to local:", e);
      }
    }
    return loadCMSData().products;
  },

  async saveProduct(item: ProductItemCMS): Promise<ProductItemCMS> {
    const current = loadCMSData();
    const index = current.products.findIndex((p) => p.id === item.id);
    let updatedProducts: ProductItemCMS[];
    if (index >= 0) {
      updatedProducts = [...current.products];
      updatedProducts[index] = item;
    } else {
      updatedProducts = [item, ...current.products];
    }
    saveCMSData({ ...current, products: updatedProducts });

    const client = getSupabaseClient();
    if (!client) reportSyncError("product save", "Supabase is not connected in this browser.");
    if (client) {
      try {
        warnOnError("product save", await client.from("cms_products").upsert(forTable("cms_products", item)));
      } catch (e) {
        reportSyncError("product upsert", e);
      }
    }

    return item;
  },

  async deleteProduct(id: string): Promise<boolean> {
    const current = loadCMSData();
    const updatedProducts = current.products.filter((p) => p.id !== id);
    saveCMSData({ ...current, products: updatedProducts });

    const client = getSupabaseClient();
    if (!client) reportSyncError("product delete", "Supabase is not connected in this browser.");
    if (client) {
      try {
        warnOnError("product delete", await client.from("cms_products").delete().eq("id", id));
      } catch (e) {
        reportSyncError("product delete", e);
      }
    }

    return true;
  },

  // Settings & Hero Slides
  async getSettings(): Promise<SiteSettingsCMS> {
    const client = getSupabaseClient();
    if (client) {
      try {
        const { data, error } = await client
          .from("cms_settings")
          .select("*")
          .eq("id", "site_config")
          .single();
        if (!error && data) return data.settings as SiteSettingsCMS;
      } catch (e) {
        console.warn("Supabase getSettings fallback to local:", e);
      }
    }
    return loadCMSData().settings;
  },

  async saveSettings(input: SiteSettingsCMS): Promise<SiteSettingsCMS> {
    const settings = publicSettings(input);
    const current = loadCMSData();
    saveCMSData({ ...current, settings });

    const client = getSupabaseClient();
    if (client) {
      try {
        warnOnError(
          "settings save",
          await client.from("cms_settings").upsert({ id: "site_config", settings }),
        );
      } catch (e) {
        reportSyncError("settings upsert", e);
      }
    }

    return settings;
  },

  async getHeroSlides(): Promise<HeroSlideCMS[]> {
    const settings = await this.getSettings();
    if (settings.hero_slides && settings.hero_slides.length > 0) {
      return [...settings.hero_slides].sort((a, b) => a.order - b.order);
    }
    return INITIAL_HERO_SLIDES;
  },

  async saveHeroSlides(slides: HeroSlideCMS[]): Promise<HeroSlideCMS[]> {
    const settings = await this.getSettings();
    const updated = { ...settings, hero_slides: slides };
    await this.saveSettings(updated);
    return slides;
  },

  // Subscribers
  async getSubscribers(): Promise<SubscriberItem[]> {
    const client = getSupabaseClient();
    if (client) {
      try {
        const { data, error } = await client
          .from("cms_subscribers")
          .select("*")
          .order("subscribedAt", { ascending: false });
        if (!error && data) return data as SubscriberItem[];
      } catch (e) {
        console.warn("Supabase getSubscribers fallback to local:", e);
      }
    }
    return loadCMSData().subscribers;
  },

  async addSubscriber(
    email: string,
    name?: string,
  ): Promise<{ success: boolean; subscriber: SubscriberItem; isNew: boolean }> {
    const trimmed = email.trim().toLowerCase();
    if (!trimmed || !trimmed.includes("@")) {
      throw new Error("Please provide a valid email address");
    }

    const current = loadCMSData();
    const existing = current.subscribers.find((s) => s.email.toLowerCase() === trimmed);

    if (existing) {
      if (existing.status !== "active") {
        existing.status = "active";
        saveCMSData({ ...current });
      }
      return { success: true, subscriber: existing, isNew: false };
    }

    const newSub: SubscriberItem = {
      id: `sub-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      email: trimmed,
      name: name?.trim() || undefined,
      status: "active",
      subscribedAt: new Date().toISOString(),
    };

    // The subscription only counts once the company can see it, so a failed cloud
    // save is reported to the visitor. 23505 = this email is already subscribed.
    const client = getSupabaseClient();
    if (!client) throw new Error("Subscriptions are not available right now");
    const { error } = await client.from("cms_subscribers").insert(newSub);
    if (error && error.code !== "23505") throw new Error(error.message);

    saveCMSData({ ...current, subscribers: [newSub, ...current.subscribers] });

    return { success: true, subscriber: newSub, isNew: !error };
  },

  async updateSubscriber(id: string, updates: Partial<SubscriberItem>): Promise<SubscriberItem> {
    const current = loadCMSData();
    const index = current.subscribers.findIndex((s) => s.id === id);
    if (index === -1) throw new Error("Subscriber not found");

    const updated = { ...current.subscribers[index], ...updates };
    current.subscribers[index] = updated;
    saveCMSData({ ...current });

    const client = getSupabaseClient();
    if (client) {
      try {
        warnOnError(
          "subscriber update",
          await client.from("cms_subscribers").update(updates).eq("id", id),
        );
      } catch (e) {
        reportSyncError("subscriber update", e);
      }
    }

    return updated;
  },

  async deleteSubscriber(id: string): Promise<boolean> {
    const current = loadCMSData();
    saveCMSData({
      ...current,
      subscribers: current.subscribers.filter((s) => s.id !== id),
    });

    const client = getSupabaseClient();
    if (client) {
      try {
        warnOnError(
          "subscriber delete",
          await client.from("cms_subscribers").delete().eq("id", id),
        );
      } catch (e) {
        reportSyncError("subscriber delete", e);
      }
    }

    return true;
  },

  // Email Logs
  async getEmailLogs(): Promise<EmailLogItem[]> {
    const client = getSupabaseClient();
    if (client) {
      try {
        const { data, error } = await client
          .from("cms_email_logs")
          .select("*")
          .order("sentAt", { ascending: false });
        if (!error && data) return data as EmailLogItem[];
      } catch (e) {
        console.warn("Supabase getEmailLogs fallback to local:", e);
      }
    }
    return loadCMSData().email_logs;
  },

  async addEmailLog(log: EmailLogItem): Promise<EmailLogItem> {
    const current = loadCMSData();
    saveCMSData({ ...current, email_logs: [log, ...current.email_logs] });

    const client = getSupabaseClient();
    if (!client) reportSyncError("email log save", "Supabase is not connected in this browser.");
    if (client) {
      try {
        warnOnError("email log save", await client.from("cms_email_logs").insert(log));
      } catch (e) {
        reportSyncError("email log insert", e);
      }
    }

    return log;
  },

  // Reset to initial seed data
  resetToInitialData(): CMSData {
    const fresh = createInitialCMSData();
    saveCMSData(fresh);
    return fresh;
  },
};
