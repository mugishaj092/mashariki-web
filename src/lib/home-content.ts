// Home page content taken from the Mashariki Life company profile.
import type { Bi } from "@/lib/brand-pages";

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
