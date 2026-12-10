import type { ProductItem } from "@/lib/products-data";

// Products transcribed from two supplier catalogues:
//   1. Stainless-steel bathroom vanities, laundry cabinets and custom kitchens
//      (models 8001-8059 and 9301-9314)
//   2. 2024-2025 decorative lighting (LS-PE pendants, LS-MT table lamps, LS-PCF floor lamps)
//   3. YUE JIA (悦家门业, Foshan) aluminium sliding and hinged doors (models YJ-001 to YJ-057)
// Sizes, countertops and colours are exactly as printed. The lighting catalogue prints
// model codes only, so no wattage or dimensions are stated for lamps.
// Photos live in /public/products/{yijie,lux,doors}; "<id>.jpg" is the main photo and
// "<id>-2.jpg", "<id>-3.jpg"... are the detail photos.

type Pair = { en: string; zh: string };

const photos = (folder: string, id: string, count: number): string[] =>
  Array.from({ length: count }, (_, i) =>
    i === 0 ? `/products/${folder}/${id}.jpg` : `/products/${folder}/${id}-${i + 1}.jpg`,
  );

/* -------------------------------------------------------------------------- */
/*  Bathroom vanities and laundry cabinets                                     */
/* -------------------------------------------------------------------------- */

const SERIES = {
  G: {
    en: "GANAS",
    zh: "加纳斯",
    kind: { en: "Stainless Steel Bathroom Vanity", zh: "不锈钢浴室柜" },
    desc: {
      en: "GANAS series: light-luxury styling with bold colour and generous proportions.",
      zh: "加纳斯系列：轻奢时尚，大方美观，随性构思您的卫浴空间。",
    },
  },
  M: {
    en: "MANSAWA",
    zh: "曼莎华",
    kind: { en: "Stainless Steel Bathroom Vanity", zh: "不锈钢浴室柜" },
    desc: {
      en: "MANSAWA series: geometric lines and refined colours for a low-key, artistic bathroom.",
      zh: "曼莎华系列：提炼几何与线条元素，搭配高级素雅的空间色彩，打造低调轻奢、富有艺术情调的空间。",
    },
  },
  K: {
    en: "KATIA",
    zh: "卡提亚",
    kind: { en: "Stainless Steel Bathroom Vanity", zh: "不锈钢浴室柜" },
    desc: {
      en: "KATIA series: vanities that combine practical storage with a clean, tasteful look.",
      zh: "卡提亚系列：浴室柜不仅是重要的收纳家具，也是最直观体现空间美感和品味的存在。",
    },
  },
  I: {
    en: "ISLOW",
    zh: "伊斯洛",
    kind: { en: "Stainless Steel Laundry Cabinet", zh: "不锈钢洗衣柜" },
    desc: {
      en: "ISLOW series: balcony laundry cabinets that add storage, protect the washing machine and give the balcony an integrated look.",
      zh: "伊斯洛系列：阳台洗衣柜可增大收纳空间、保护洗衣机，让阳台看起来更有整体感。",
    },
  },
} as const;

type SeriesKey = keyof typeof SERIES;

const PARTS: Record<string, Pair> = {
  main: { en: "Main cabinet", zh: "主柜" },
  counter: { en: "Worktop size", zh: "台面尺寸" },
  shelf: { en: "Shelf", zh: "置物架" },
  rack: { en: "Shelf rack", zh: "层架" },
  mirror: { en: "Mirror", zh: "镜子" },
  mirrorCab: { en: "Mirror cabinet", zh: "镜柜" },
  side: { en: "Side cabinet", zh: "侧柜" },
  wall: { en: "Wall cabinet", zh: "吊柜" },
  left: { en: "Left cabinet", zh: "左侧柜" },
  right: { en: "Right cabinet", zh: "右侧柜" },
  washer: { en: "Washing-machine cabinet (left)", zh: "左侧洗衣机柜" },
  full: { en: "Integrated cabinet", zh: "整体柜" },
};

const MIRROR_NOTE: Record<string, Pair> = {
  led: { en: " (LED light)", zh: "（LED 灯）" },
  fog: { en: " (LED light + anti-fog)", zh: "（LED 灯 + 防雾）" },
};

// Countertop / basin materials as printed, with English names.
const TOPS: Record<string, string> = {
  冷翡翠岩板: "Cold Jade sintered stone",
  流幕蓝岩板: "Waterfall Blue sintered stone",
  墨绿海棠岩板: "Dark Green Begonia sintered stone",
  烷溪沙岩板: "Huanxi Sand sintered stone",
  朱砂红岩板: "Cinnabar Red sintered stone",
  "雪山石岩板 + 台上盆": "Snow Mountain sintered stone + countertop basin",
  布加迪岩板: "Bugatti Black sintered stone",
  "布加迪岩板 + 台上灰黑水晶盆": "Bugatti Black sintered stone + grey-black crystal countertop basin",
  莎士比亚黑岩板: "Shakespeare Black sintered stone",
  慕尼黑岩板: "Munich sintered stone",
  水云纱岩板: "Water Cloud sintered stone",
  水云纱岩板一体盆: "Water Cloud sintered stone, integrated basin",
  鎏金白岩板: "Gilded White sintered stone",
  鎏金白岩板一体盆: "Gilded White sintered stone, integrated basin",
  维克深灰岩板: "Vico Dark Grey sintered stone",
  铂晶石一体盆: "Platinum crystal stone, integrated basin",
  "亚玛逊绿岩板 + 鎏金白岩板": "Amazon Green + Gilded White sintered stone",
  雪山白岩板: "Snow Mountain White sintered stone",
  阿玛尼灰岩板: "Armani Grey sintered stone",
  鱼肚白岩板: "Fish-Belly White sintered stone",
  澳洲砂岩板: "Australian Sand sintered stone",
  湖水蓝岩板: "Lake Blue sintered stone",
  高温陶瓷盆: "High-temperature ceramic basin",
  纯黑岩板: "Pure Black sintered stone",
  雪花白岩板: "Snowflake White sintered stone",
  冰丝蓝玉岩板: "Ice Blue Jade sintered stone",
  纯白岩板: "Pure White sintered stone",
  石英石洗衣盆: "Quartz stone laundry basin",
  花岗岩洗衣盆: "Granite laundry basin",
};

// Cabinet colours as printed, with English names.
const COLORS: Record<string, string> = {
  米黄: "Beige",
  哑白: "Matte White",
  砂灰: "Sand Grey",
  沙灰: "Sand Grey",
  灰蜡蓝: "Grey Wax Blue",
  柠檬砂黄: "Lemon Sand Yellow",
  柠檬黄: "Lemon Yellow",
  朱砂红: "Cinnabar Red",
  子午灰: "Meridian Grey",
  竖栅普深红: "Fluted Deep Red",
  竖栅灰蜡蓝: "Fluted Grey Wax Blue",
  爱马仕橙: "Bright Orange",
  韩式压纹帝都灰: "Embossed Imperial Grey",
  红砂紫香槟: "Red Sand Purple Champagne",
  高级灰: "Premium Grey",
  高级黑: "Premium Black",
  冷艳墨绿: "Cool Dark Green",
  灰砂纹: "Grey Sand Texture",
  卡其灰: "Khaki Grey",
  卡其色: "Khaki",
  坚珊薄哑灰: "Fluted Matte Grey",
  砂面绅士灰: "Sand-finish Gentleman Grey",
  雅士白: "Elegant White",
  灰蓝细砂: "Grey-Blue Fine Sand",
  缇娜兰: "Tina Blue",
  青草绿: "Grass Green",
  砂面薄荷绿: "Sand-finish Mint Green",
  浅紫肤感: "Soft-touch Light Purple",
  尼德兰: "Netherland Blue",
  砂纹尼德兰: "Sand-texture Netherland Blue",
  浅灰哑光: "Matte Light Grey",
  砂面高级灰: "Sand-finish Premium Grey",
  风尘灰: "Dust Grey",
  灰棉纹: "Grey Cotton Texture",
  抹茶奶绿: "Matcha Green",
  伯爵灰: "Earl Grey",
  深褐卡其: "Dark Brown Khaki",
  浅灰砂纹: "Light Grey Sand Texture",
  细砂灰: "Fine Sand Grey",
  玫红: "Rose Red",
  樱花粉: "Cherry Blossom Pink",
  砂面烟草灰: "Sand-finish Tobacco Grey",
  洛可可兰: "Rococo Blue",
  砂纹粉红: "Sand-texture Pink",
  星空蓝: "Starry Blue",
  铁灰: "Iron Grey",
  可可卡其: "Cocoa Khaki",
  皓月灰: "Moon Grey",
  砂面布鲁灰: "Sand-finish Blue Grey",
  细砂暖黄: "Fine Sand Warm Yellow",
  滨海湾灰: "Marina Bay Grey",
  格栅压纹天鹅白: "Embossed Swan White",
  砂面浅蓝: "Sand-finish Light Blue",
};

const SPRAYED = "（喷涂）";

// "哑白（喷涂）+ 砂灰" -> "Matte White (sprayed) + Sand Grey"
function colorToEnglish(zh: string): string {
  return zh
    .split("+")
    .map((part) => {
      const name = part.trim();
      const sprayed = name.endsWith(SPRAYED);
      const key = sprayed ? name.slice(0, -SPRAYED.length) : name;
      const en = COLORS[key];
      if (!en) throw new Error(`catalog-products: no English name for colour "${key}"`);
      return sprayed ? `${en} (sprayed)` : en;
    })
    .join(" + ");
}

function topToEnglish(zh: string): string {
  const en = TOPS[zh];
  if (!en) throw new Error(`catalog-products: no English name for countertop "${zh}"`);
  return en;
}

const QUARTZ_BASIN_COLORS: Pair = {
  en: "Matte Rock White, Matte Rock Grey, Matte Rock Yellow, Matte Rock Red, Pearl White, Milan Grey, Sand Yellow, Gold-inlaid Jade, Seven-colour White",
  zh: "哑光岩石白、哑光岩石灰、哑光岩石黄、哑光岩石红、珍珠白、米兰灰、沙仕黄、金镶玉、七彩白",
};
const GRANITE_BASIN_COLORS: Pair = {
  en: "Matte Rock White, Matte Rock Grey, Matte Rock Yellow, Matte Rock Red, Matte Black, Matte Grey, Matte White",
  zh: "哑光岩石白、哑光岩石灰、哑光岩石黄、哑光岩石红、哑黑、哑灰、哑白",
};

// [model, series, parts ("key:size[:mirror note]"), countertop (zh), colour (zh), photo count]
// Sizes are in millimetres, exactly as printed in the catalogue.
type CabinetRow = [string, SeriesKey, string[], string, string, number];

const CABINET_ROWS: CabinetRow[] = [
  // GANAS (catalogue pages 007-030)
  ["8001", "G", ["main:1600×550", "shelf:980×120", "mirror:1000×500 ×2:fog"], "冷翡翠岩板", "米黄", 3],
  ["8002", "G", ["main:1000×550", "shelf:400×120", "mirror:900×600:fog"], "流幕蓝岩板", "哑白（喷涂）+ 砂灰", 2],
  ["8003", "G", ["main:800×550", "shelf:700×120", "mirror:700×700:fog"], "墨绿海棠岩板", "米黄 + 沙灰", 2],
  ["8004", "G", ["main:1500×550", "shelf:400×120", "mirror:700×700 ×2:led"], "墨绿海棠岩板", "米黄 + 哑白（喷涂）", 4],
  ["8005", "G", ["main:1200×550", "shelf:400×120", "mirror:700×700:led"], "烷溪沙岩板", "灰蜡蓝 + 柠檬砂黄（喷涂）", 2],
  ["8006", "G", ["main:900×550", "shelf:400×120", "mirror:700×700:led"], "朱砂红岩板", "朱砂红（喷涂）+ 哑白", 2],
  ["8007", "G", ["main:1000×550", "shelf:500×120", "mirror:700×700:led"], "雪山石岩板 + 台上盆", "子午灰 + 竖栅普深红", 2],
  ["8008", "G", ["main:1200×550", "shelf:500×120", "mirror:550×1200:led"], "雪山石岩板 + 台上盆", "子午灰 + 竖栅灰蜡蓝", 2],
  ["8009", "G", ["main:1200×550", "shelf:550×120", "mirror:600×1000:fog"], "布加迪岩板", "爱马仕橙（喷涂）+ 韩式压纹帝都灰", 3],
  ["8010", "G", ["main:1000×550", "shelf:500×120", "mirror:550×900:fog"], "莎士比亚黑岩板", "红砂紫香槟", 3],
  ["8011", "G", ["main:1000×550", "shelf:550×120", "mirror:500×900:led"], "慕尼黑岩板", "高级灰 + 爱马仕橙", 2],
  // MANSAWA (catalogue pages 031-074)
  ["8012", "M", ["main:1500×550", "shelf:250×800", "mirror:1200×550 + 1000×550:fog"], "水云纱岩板", "冷艳墨绿", 2],
  ["8013", "M", ["main:1400×550", "side:500×750", "mirror:800×750:fog"], "鎏金白岩板", "红砂紫香槟 + 灰砂纹", 3],
  ["8014", "M", ["main:1200×550", "shelf:700×120", "mirror:700×700:fog"], "鎏金白岩板", "爱马仕橙（喷涂）+ 哑白", 2],
  ["8015", "M", ["main:1200×550", "shelf:500×120", "mirror:600×1000:led"], "鎏金白岩板一体盆", "卡其灰 + 灰砂纹（喷涂）", 3],
  ["8016", "M", ["main:1200×550", "rack:280×850", "mirror:1200×600:fog"], "水云纱岩板", "子午灰 + 红砂紫香槟", 3],
  ["8017", "M", ["main:1100×550", "shelf:400×120", "mirror:600×1000:fog"], "维克深灰岩板", "子午灰 + 坚珊薄哑灰", 2],
  ["8018", "M", ["main:900×550", "shelf:300×120", "mirror:700×700:fog"], "墨绿海棠岩板", "米黄", 2],
  ["8019", "M", ["main:800×500", "mirrorCab:750×700:fog"], "铂晶石一体盆", "砂面绅士灰 + 爱马仕橙", 2],
  ["8020", "M", ["main:1200×500", "rack:280×850", "mirror:1200×600:fog"], "铂晶石一体盆", "砂面绅士灰 + 爱马仕橙", 2],
  ["8021", "M", ["main:1600×550", "side:1500×600", "mirror:900×600:led"], "亚玛逊绿岩板 + 鎏金白岩板", "雅士白", 3],
  ["8022", "M", ["main:1600×550", "side:700×150×800", "mirrorCab:900×150×800"], "水云纱岩板", "灰蓝细砂", 3],
  ["8023", "M", ["main:1100×550", "shelf:280×850", "mirror:1100×600:fog"], "鎏金白岩板", "缇娜兰 + 爱马仕橙", 2],
  ["8024", "M", ["main:1500×550", "shelf:280×850", "mirror:1500×600:fog"], "水云纱岩板", "青草绿", 3],
  ["8025", "M", ["main:1000×550", "shelf:250×700", "mirror:800×700:fog"], "雪山白岩板", "砂面薄荷绿 + 砂灰（喷涂）", 2],
  ["8026", "M", ["main:1200×550", "shelf:250×700", "mirror:700×700:led"], "雪山白岩板", "浅紫肤感", 2],
  ["8027", "M", ["main:1000×550", "shelf:250×700", "mirror:750×700:fog"], "维克深灰岩板", "尼德兰（喷涂）", 3],
  ["8028", "M", ["main:700×550", "mirror:600×800:fog"], "阿玛尼灰岩板", "浅灰哑光（喷涂）+ 砂面高级灰", 2],
  ["8029", "M", ["main:1100×550", "shelf:400×120", "mirror:600×900:fog"], "阿玛尼灰岩板", "米黄（喷涂）+ 爱马仕橙", 2],
  ["8030", "M", ["main:1100×550", "mirrorCab:1000×750:fog"], "水云纱岩板", "风尘灰 + 灰棉纹（喷涂）", 2],
  ["8031", "M", ["main:1200×550", "shelf:280×850", "mirror:1200×600:led"], "布加迪岩板", "砂纹尼德兰 + 砂灰（喷涂）", 3],
  ["8032", "M", ["main:1000×550", "shelf:280×850", "mirror:1000×600:led"], "布加迪岩板", "卡其灰 + 灰棉纹", 2],
  ["8033", "M", ["main:1000×550", "shelf:400×120", "mirror:700×700:led"], "布加迪岩板 + 台上灰黑水晶盆", "卡其灰 + 灰棉纹", 2],
  ["8034", "M", ["main:900×550", "shelf:400×120", "mirror:500×1050:led"], "鱼肚白岩板", "抹茶奶绿（喷涂）", 2],
  ["8035", "M", ["main:1000×550", "mirrorCab:900×800:led"], "布加迪岩板", "灰棉纹 + 伯爵灰", 3],
  ["8036", "M", ["main:900×550", "shelf:400×120", "mirror:700×700:led"], "维克深灰岩板", "砂灰（喷涂）", 2],
  ["8037", "M", ["main:900×550", "rack:220×700", "mirror:650×700:led"], "维克深灰岩板", "抹茶奶绿 + 砂灰", 2],
  ["8038", "M", ["main:1000×550", "shelf:280×850", "mirror:1000×600:led"], "布加迪岩板", "卡其灰 + 灰棉纹", 2],
  ["8039", "M", ["main:900×550", "shelf:700×120", "mirror:700×700:led"], "布加迪岩板", "灰棉纹", 2],
  ["8040", "M", ["main:700×550", "shelf:400×120", "mirror:600×600:led"], "布加迪岩板", "卡其灰", 3],
  ["8041", "M", ["main:800×550", "shelf:700×120", "mirror:700×700:led"], "鎏金白岩板", "深褐卡其", 2],
  // KATIA (catalogue pages 075-089)
  ["8042", "K", ["main:1500×550", "rack:280×850", "mirror:1500×700:fog"], "鎏金白岩板", "浅灰砂纹（喷涂）", 2],
  ["8043", "K", ["main:1000×550", "shelf:280×850", "mirror:1000×600:led"], "澳洲砂岩板", "细砂灰", 2],
  ["8044", "K", ["main:900×550", "shelf:700×120", "mirror:700×700:led"], "朱砂红岩板", "朱砂红（喷涂）", 2],
  ["8045", "K", ["main:900×550", "mirror:600×800:led", "side:250×800"], "莎士比亚黑岩板", "玫红 + 砂面绅士灰", 2],
  ["8046", "K", ["main:700×550", "shelf:700×120", "mirror:600×600:led"], "水云纱岩板", "青草绿 + 爱马仕橙", 2],
  ["8047", "K", ["main:700×550", "mirror:700×700:led"], "鱼肚白岩板", "樱花粉", 3],
  ["8048", "K", ["main:900×550", "mirror:600×800:led", "side:250×800"], "水云纱岩板", "砂面烟草灰", 2],
  ["8049", "K", ["main:800×550", "shelf:400×120", "mirror:1050×500:led"], "湖水蓝岩板", "洛可可兰（喷涂）", 2],
  ["8050", "K", ["main:700×500", "mirrorCab:650×700:led"], "高温陶瓷盆", "樱花粉", 2],
  ["8051", "K", ["main:800×550", "mirror:750×800:led"], "水云纱岩板", "红砂紫香槟", 2],
  ["8052", "K", ["main:800×550", "mirrorCab:700×800"], "鱼肚白岩板", "砂纹粉红", 2],
  ["8053", "K", ["main:800×550", "mirrorCab:750×800"], "水云纱岩板", "砂面烟草灰", 2],
  ["8054", "K", ["main:700×550", "shelf:400×120", "mirror:600×600:led"], "布加迪岩板", "灰棉纹", 3],
  ["8055", "K", ["main:800×550", "shelf:400×120", "mirror:700×800:led"], "纯黑岩板", "爱马仕橙 + 高级黑", 3],
  ["8056", "K", ["main:800×500", "mirror:750×800"], "高温陶瓷盆", "哑白 + 星空蓝", 3],
  ["8057", "K", ["main:700×500", "mirror:650×800"], "高温陶瓷盆", "星空蓝", 3],
  ["8058", "K", ["main:800×550", "mirror:700×800"], "雪花白岩板", "铁灰 + 爱马仕橙", 3],
  ["8059", "K", ["main:600×500", "mirror:600×750:led"], "高温陶瓷盆", "铁灰", 3],
  // ISLOW laundry cabinets (catalogue pages 090-108)
  ["9301", "I", ["main:1600×650", "wall:1600×250×1000", "side:300×650×2600"], "鎏金白岩板", "可可卡其 + 铁灰", 3],
  ["9302", "I", ["main:1300×650", "wall:1300×250×1000", "left:600×650×2600", "right:300×650×2600"], "石英石洗衣盆", "爱马仕橙 + 高级黑", 3],
  ["9303", "I", ["counter:700×650", "mirror:700×700:led", "wall:700×650", "side:300×650×2600"], "鱼肚白岩板", "皓月灰", 3],
  ["9304", "I", ["main:1300×650", "left:300×650×2600", "wall:1300×200×1100"], "石英石洗衣盆", "砂面布鲁灰 + 细砂暖黄", 3],
  ["9305", "I", ["main:2000×650", "wall:2000×250×1700"], "冰丝蓝玉岩板", "玫红 + 缇娜兰", 2],
  ["9306", "I", ["main:1300×650", "wall:1300×250×1000"], "石英石洗衣盆", "樱花粉 + 柠檬砂黄", 2],
  ["9307", "I", ["main:1500×650", "wall:1200×250×1100"], "鱼肚白岩板", "青草绿 + 柠檬黄", 2],
  ["9308", "I", ["main:1600×650", "mirror:700×700:led", "side:500×800"], "水云纱岩板一体盆", "滨海湾灰 + 爱马仕橙", 2],
  ["9309", "I", ["main:1800×650", "mirrorCab:1000×150×800:fog", "side:700×150×800"], "水云纱岩板一体盆", "格栅压纹天鹅白", 2],
  ["9310", "I", ["main:1600×650", "mirrorCab:900×800:fog", "side:600×800"], "水云纱岩板", "哑白 + 卡其色", 2],
  ["9311", "I", ["main:800×650", "washer:650×650×2400", "wall:800×1100×250"], "石英石洗衣盆", "缇娜兰", 2],
  ["9312", "I", ["main:800×650", "full:1450×650×2600"], "纯白岩板", "砂面浅蓝", 2],
  ["9313", "I", ["main:1100×650", "wall:1100×250×1000", "right:400×650×2400"], "花岗岩洗衣盆", "风尘灰", 2],
  ["9314", "I", ["main:1400×650", "wall:1400×250×1700"], "石英石洗衣盆", "尼德兰", 2],
];

const STEEL_FEATURES: Pair[] = [
  { en: "Food-grade 304 stainless steel cabinet body", zh: "食品级 304 不锈钢柜体" },
  { en: "Metal honeycomb core panels that do not deform", zh: "金属蜂窝芯板材，不变形" },
  { en: "Zero formaldehyde", zh: "零甲醛" },
  { en: "Resistant to high temperature and corrosion", zh: "耐高温、耐腐蚀" },
];

function buildCabinet([model, seriesKey, parts, topZh, colorZh, photoCount]: CabinetRow): ProductItem {
  const series = SERIES[seriesKey];
  const top: Pair = { en: topToEnglish(topZh), zh: topZh };
  const color: Pair = { en: colorToEnglish(colorZh), zh: colorZh };

  const partSpecs = parts.map((part) => {
    const [key, size, note] = part.split(":");
    const label = PARTS[key];
    if (!label) throw new Error(`catalog-products: unknown part "${key}" on ${model}`);
    const extra = note ? MIRROR_NOTE[note] : undefined;
    return {
      key,
      size,
      label: label.en,
      labelZh: label.zh,
      value: `${size} mm${extra ? extra.en : ""}`,
      valueZh: `${size} mm${extra ? extra.zh : ""}`,
    };
  });
  const [lead, ...others] = partSpecs;

  const specs: ProductItem["specs"] = [
    { label: "Model", labelZh: "型号", value: model, valueZh: model },
    { label: lead.label, labelZh: lead.labelZh, value: lead.value, valueZh: lead.valueZh },
    { label: "Countertop", labelZh: "台面", value: top.en, valueZh: top.zh },
    { label: "Colour", labelZh: "色板", value: color.en, valueZh: color.zh },
    ...others.map(({ label, labelZh, value, valueZh }) => ({ label, labelZh, value, valueZh })),
  ];
  const basinColors =
    topZh === "石英石洗衣盆" ? QUARTZ_BASIN_COLORS : topZh === "花岗岩洗衣盆" ? GRANITE_BASIN_COLORS : null;
  if (basinColors) {
    specs.push({
      label: "Basin colour options",
      labelZh: "盆面可选颜色",
      value: basinColors.en,
      valueZh: basinColors.zh,
    });
  }
  specs.push({
    label: "Cabinet material",
    labelZh: "柜体材质",
    value: "Food-grade 304 stainless steel, metal honeycomb core",
    valueZh: "食品级 304 不锈钢，金属蜂窝芯",
  });

  const gallery = photos("yijie", model, photoCount);
  const included = partSpecs.map((p) => `${p.label.toLowerCase()} ${p.value}`).join("; ");
  const includedZh = partSpecs.map((p) => `${p.labelZh} ${p.valueZh}`).join("；");

  return {
    id: `cabinet-${model}`,
    name: `${series.en} ${model} ${series.kind.en} (${lead.size} mm)`,
    nameZh: `${series.zh}系列 ${model} ${series.kind.zh} (${lead.size} mm)`,
    category: "Bathroom & Sanitary Ware",
    categoryZh: "卫浴家居与岩板定制",
    categoryKey: "bathroom-home",
    modes: ["buy"],
    image: gallery[0],
    gallery,
    tagline: `${top.en} · ${color.en}`,
    taglineZh: `${top.zh} · ${color.zh}`,
    description: `${series.desc.en} Model ${model} as catalogued: ${included}. Countertop: ${top.en}. Colour: ${color.en}.`,
    descriptionZh: `${series.desc.zh}型号 ${model} 配置：${includedZh}。台面：${top.zh}。色板：${color.zh}。`,
    badge: series.en,
    badgeZh: `${series.zh}系列`,
    specs,
    features: STEEL_FEATURES.map((f) => f.en),
    featuresZh: STEEL_FEATURES.map((f) => f.zh),
  };
}

const KITCHEN: ProductItem = {
  id: "cabinet-custom-kitchen",
  name: "Custom-Made Stainless Steel Kitchen Cabinets",
  nameZh: "非标定制精品不锈钢厨柜系列",
  category: "Bathroom & Sanitary Ware",
  categoryZh: "卫浴家居与岩板定制",
  categoryKey: "bathroom-home",
  modes: ["buy"],
  image: "/products/yijie/kitchen.jpg",
  gallery: photos("yijie", "kitchen", 3),
  tagline: "Made to measure in the baking-paint, film and sintered-stone finishes of the colour card",
  taglineZh: "按尺寸定制，可选色卡中的烤漆、覆膜与岩板饰面",
  description:
    "Custom (non-standard) kitchen cabinets built to the room's measurements. Refined materials and careful detailing combine a simple look with a touch of luxury, and staggered units give the kitchen both character and practical storage.",
  descriptionZh:
    "非标定制精品厨柜。张弛有度的简与奢，凭借精致的材质与独到的细节，将优雅气质表现得淋漓尽致；错落的设计洋溢艺术气息又兼具性能优势。",
  badge: "Custom",
  badgeZh: "非标定制",
  specs: [
    { label: "Type", labelZh: "类型", value: "Custom kitchen cabinets", valueZh: "非标定制厨柜" },
    { label: "Sizes", labelZh: "尺寸", value: "Made to measure", valueZh: "按现场尺寸定制" },
    { label: "Finishes", labelZh: "饰面", value: "See the colour card", valueZh: "详见色卡" },
    {
      label: "Cabinet material",
      labelZh: "柜体材质",
      value: "Food-grade 304 stainless steel, metal honeycomb core",
      valueZh: "食品级 304 不锈钢，金属蜂窝芯",
    },
  ],
  features: STEEL_FEATURES.map((f) => f.en),
  featuresZh: STEEL_FEATURES.map((f) => f.zh),
};

const COLOR_CARD: ProductItem = {
  id: "rock-slab-finish-color-card-110",
  name: "Cabinet Colour Card: Baking Paint, Film and Sintered Stone Finishes",
  nameZh: "柜体色卡：烤漆、覆膜与岩板系列",
  category: "Bathroom & Sanitary Ware",
  categoryZh: "卫浴家居与岩板定制",
  categoryKey: "bathroom-home",
  modes: ["buy"],
  image: "/products/yijie/8021-3.jpg",
  gallery: ["/products/yijie/8021-3.jpg", "/products/yijie/8001-2.jpg", "/products/yijie/8009-3.jpg"],
  tagline: "15 baking-paint colours, 25 film finishes and 15 sintered stone countertops",
  taglineZh: "15 款烤漆色、25 款覆膜饰面、15 款岩板台面",
  description:
    "The full finish list for the bathroom vanity, laundry cabinet and custom kitchen ranges. Printed colours can differ slightly from the real product; the actual product colour prevails.",
  descriptionZh:
    "浴室柜、洗衣柜与定制厨柜系列的完整饰面选项。由于印刷关系，产品颜色与图片可能略有差异，一切以实物颜色为准。",
  badge: "Colour Card",
  badgeZh: "色卡",
  specs: [
    {
      label: "Baking paint series",
      labelZh: "烤漆系列",
      value:
        "Grey Cotton Texture, Grey Sand Texture, Black Sand Texture, Imperial Grey, Embossed Imperial Grey, Matte White, Milk Coffee, Cocoa Khaki, Khaki Grey, Matte Light Grey, Princess Pink, Netherland (Rococo) Blue, Matcha Green, Cinnabar Red, Bright Orange",
      valueZh:
        "灰棉纹、灰砂纹、黑砂纹、帝都灰、韩式压纹帝都灰、哑白、奶咖色、可可卡其、卡其灰、浅灰亚光、公主粉、尼德兰（洛可可兰）、抹茶奶绿、朱砂红、爱马仕橙",
    },
    {
      label: "Film covered series",
      labelZh: "覆膜系列",
      value:
        "Embossed Swan White, Fluted Grey Wax Blue, Fluted Deep Red, Soft-touch Light Purple, Bright Orange, Sand-finish Light Blue, Sand-finish Tina Blue, Grass Green, Netherland Blue, Cool Dark Green, Grey-Blue Sand Texture, Red Sand Purple Champagne, Cherry Blossom Pink, Rose Red, Beige, Meridian Grey, Marina Bay Grey, Sand-finish Moon Grey, Tobacco Grey, Fine Sand Dark Brown Khaki, Matte White, Dust Grey, Sand-finish Blue Grey, Sand-finish Premium Grey, Sand-finish Gentleman (Earl) Grey",
      valueZh:
        "格栅压纹天鹅白、竖栅灰蜡蓝、竖栅普深红、浅紫肤感、爱马仕橙、砂面浅蓝、砂面缇娜兰、青草绿、尼德兰、冷艳墨绿、灰蓝砂纹、红砂紫香槟、樱花粉、玫红、米黄、子午灰、滨海湾灰、砂面皓月灰、烟草灰、细砂深褐卡其、哑白、风尘灰、砂面布鲁灰、砂面高级灰、砂面绅士灰（伯爵灰）",
    },
    {
      label: "Sintered stone series",
      labelZh: "岩板系列",
      value:
        "Cold Jade, Shakespeare Black, Huanxi Sand, Gilded White, Dark Green Begonia, Australian Sand, Waterfall Blue, Vico Dark Grey, Water Cloud, Snow Mountain Stone, Armani Grey, Bugatti Black, Matte Pure Black, Cinnabar Red, Lake Blue",
      valueZh:
        "冷翡翠、莎士比亚黑、烷溪沙、鎏金白、墨绿海棠、澳洲砂岩、流幕蓝、维克深灰、水云纱、雪山石、阿玛尼灰、布加迪、哑光纯黑、朱砂红、湖水蓝",
    },
  ],
  features: [
    "Finishes apply to the vanity, laundry cabinet and custom kitchen ranges",
    "Actual product colour prevails over printed or on-screen colour",
  ],
  featuresZh: ["饰面适用于浴室柜、洗衣柜与定制厨柜系列", "颜色以实物为准，印刷或屏幕显示可能存在色差"],
};

/* -------------------------------------------------------------------------- */
/*  Decorative lighting                                                        */
/* -------------------------------------------------------------------------- */

const LAMP_TYPES = {
  p: {
    category: "Pendant & Decorative",
    categoryZh: "吊灯与艺术装饰灯",
    categoryKey: "decorative",
    type: { en: "Pendant / decorative light", zh: "吊灯 / 装饰灯" },
  },
  t: {
    category: "Table & Floor Lamps",
    categoryZh: "台灯、落地灯与家居",
    categoryKey: "indoor-home",
    type: { en: "Table lamp", zh: "台灯" },
  },
  f: {
    category: "Table & Floor Lamps",
    categoryZh: "台灯、落地灯与家居",
    categoryKey: "indoor-home",
    type: { en: "Floor lamp", zh: "落地灯" },
  },
} as const;

// [photo id, type, name (en), name (zh), model codes, finish shown (en), finish shown (zh), photo count]
// An empty model list means the catalogue shows the lamp without a printed code.
type LampRow = [string, keyof typeof LAMP_TYPES, string, string, string[], string, string, number];

const LAMP_ROWS: LampRow[] = [
  // Pendants and decorative lights
  ["ls-pe2741", "p", "Swirl Glass Wall & Ceiling Light", "旋纹玻璃壁灯 / 吸顶灯", ["LS-PE2741", "LS-PE2741T", "LS-PE2741W"], "Rose, amber and champagne swirl glass; a blue version is also shown", "玫瑰色、琥珀色、香槟色旋纹玻璃，另有蓝色款", 5],
  ["ls-pe2733", "p", "Layered Glass Disc Pendant", "叠层玻璃吊灯", ["LS-PE2733", "LS-PE2733Y"], "White top disc with blue and amber glass; yellow and orange versions are also shown", "白色顶盘配蓝色与琥珀色玻璃，另有黄色、橙色款", 2],
  ["glass-rod", "p", "Glass Rod Pendant & Floor Lamp", "玻璃棒吊灯与落地灯", [], "Clear, pink and blue glass rods on a black frame", "透明、粉色与蓝色玻璃棒，黑色支架", 1],
  ["ls-pe2736", "p", "Three-Light Wave Shade Pendant", "三头波浪灯罩吊灯", ["LS-PE2736"], "Amber, blue and green translucent shades", "琥珀色、蓝色、绿色半透明灯罩", 1],
  ["ls-pe2735", "p", "Wave Shade Pendant", "波浪灯罩吊灯", ["LS-PE2735T", "LS-PE2735A", "LS-PE2735G"], "Amber (T), green (A), green with amber top (G)", "琥珀色 (T)、绿色 (A)、绿色配琥珀色顶 (G)", 2],
  ["ls-pe2737", "p", "Curved Sheet Pendant", "弧形片吊灯", ["LS-PE2737"], "Amber; blue and green versions are also shown", "琥珀色，另有蓝色、绿色款", 2],
  ["globe-cluster", "p", "Coloured Glass Globe Pendants", "彩色玻璃球吊灯", [], "Red, amber, green, smoke and orange glass with copper-tone caps", "红色、琥珀色、绿色、烟灰色、橙色玻璃，铜色灯头", 1],
  ["ls-pe2740", "p", "Stacked Glass Pendant", "叠珠玻璃吊灯", ["LS-PE2740T", "LS-PE2740B", "LS-PE2740R"], "Amber with green (T), yellow with amber (B), yellow with red (R)", "琥珀色配绿色 (T)、黄色配琥珀色 (B)、黄色配红色 (R)", 2],
  ["ls-pe2722", "p", "Opal Glass Globe Pendant", "乳白玻璃球吊灯", ["LS-PE2722"], "Opal white glass globe", "乳白色玻璃球", 1],
  ["ls-lm0001", "p", "Tinted Glass Bell Pendant", "彩色玻璃钟形吊灯", ["LS-LM0001"], "Grey-green and pink tinted glass", "灰绿色与粉色玻璃", 1],
  ["ls-pe2703", "p", "Textured Glass Cone Pendant", "纹理玻璃锥形吊灯", ["LS-PE2703B", "LS-PE2703O"], "Clear (B) and amber (O) textured glass", "透明 (B) 与琥珀色 (O) 纹理玻璃", 1],
  ["ls-pe2734", "p", "Glass Dome Pendant with Wood Cap", "木质灯头玻璃罩吊灯", ["LS-PE2734", "LS-PE2734G", "LS-PE2734Y"], "Smoke, green (G) and amber (Y) glass; a pink version is also shown", "烟灰色、绿色 (G)、琥珀色 (Y) 玻璃，另有粉色款", 3],
  ["ls-pe2739", "p", "Double Disc Pendant", "双层碟形吊灯", ["LS-PE2739G", "LS-PE2739B"], "Green (G) and dark grey (B) textured finish", "绿色 (G) 与深灰色 (B) 质感饰面", 1],
  ["ls-pe2718", "p", "Drum Pendant with Wood Cap", "木质灯头圆筒吊灯", ["LS-PE2718", "LS-PE2718Y", "LS-PE2718B"], "Black, yellow (Y) and blue (B)", "黑色、黄色 (Y)、蓝色 (B)", 2],
  ["ls-pe2729", "p", "Ring Shade Pendant", "环形灯罩吊灯", ["LS-PE2729Y", "LS-PE2729G", "LS-PE2729B"], "Yellow (Y), green (G) and blue (B)", "黄色 (Y)、绿色 (G)、蓝色 (B)", 2],
  // Table lamps
  ["ls-mt2690", "t", "Swirl Glass Table Lamp", "旋纹玻璃台灯", ["LS-MT2690"], "Clear swirl glass shade, brass-tone stem and base", "透明旋纹玻璃灯罩，黄铜色灯杆与底座", 1],
  ["ls-mt2539", "t", "Dome Shade Table Lamp", "圆顶灯罩台灯", ["LS-MT2539"], "Black shade, stem and base", "黑色灯罩、灯杆与底座", 1],
  ["ls-mt2692", "t", "Slim Stem Table Lamp", "细杆台灯", ["LS-MT2692", "LS-MT2692G", "LS-MT2692B", "LS-MT2692W"], "Gold-tone, green (G and W) and blue (B)", "金色、绿色 (G、W)、蓝色 (B)", 4],
  ["ls-mt2642", "t", "Cone Shade Table Lamp", "锥形灯罩台灯", ["LS-MT2642", "LS-MT2642G"], "Black shade and stem with an opal glass globe", "黑色灯罩与灯杆，乳白玻璃球", 2],
  ["ls-mt2581", "t", "Glass Shade Table Lamp, Wood-Tone Base", "玻璃罩台灯（木纹底座）", ["LS-MT2581"], "Smoke glass shade, wood-tone base", "烟灰色玻璃灯罩，木纹底座", 1],
  ["ls-mt2580", "t", "Glass Shade Table Lamp, Dark Base", "玻璃罩台灯（深色底座）", ["LS-MT2580"], "Amber glass shade, dark base", "琥珀色玻璃灯罩，深色底座", 1],
  ["ls-mt2576", "t", "Mushroom Table Lamp", "蘑菇台灯", ["LS-MT2576"], "Black shade and body", "黑色灯罩与灯身", 1],
  ["ls-mt2625", "t", "Dome Mushroom Table Lamp", "圆顶蘑菇台灯", ["LS-MT2625BL", "LS-MT2625G", "LS-MT2625O"], "Blue (BL), light grey (G) and orange (O)", "蓝色 (BL)、浅灰色 (G)、橙色 (O)", 3],
  ["ls-mt2673", "t", "Dome Shade Table Lamp, Cylinder Base", "圆顶灯罩台灯（圆柱底座）", ["LS-MT2673", "LS-MT2673G"], "Yellow shade with wood-tone base; green shade with black base (G)", "黄色灯罩配木色底座；绿色灯罩配黑色底座 (G)", 1],
  ["ls-mt2679", "t", "Cone Shade Column Table Lamp", "锥形灯罩立柱台灯", ["LS-MT2679B", "LS-MT2679Y"], "Black (B) and yellow (Y)", "黑色 (B) 与黄色 (Y)", 1],
  ["ls-mt2659", "t", "Fan Leaf Table Lamp", "扇叶造型台灯", ["LS-MT2659L"], "Light blue", "浅蓝色", 1],
  ["ls-mt2675", "t", "Curved Stem Desk Lamp", "弯杆台灯", ["LS-MT2675B"], "Light blue", "浅蓝色", 1],
  ["ls-mt2654", "t", "Opal Glass Table Lamp", "乳白玻璃台灯", ["LS-MT2654"], "Opal glass shade, green base", "乳白玻璃灯罩，绿色底座", 1],
  ["ls-mt2562", "t", "Woven Rope Table Lamp", "编织绳台灯", ["LS-MT2562W", "LS-MT2562Y", "LS-MT2561B"], "White (LS-MT2562W), natural (LS-MT2562Y) and black (LS-MT2561B)", "白色 (LS-MT2562W)、原色 (LS-MT2562Y)、黑色 (LS-MT2561B)", 2],
  ["ls-mt2312", "t", "Woven Wave Shade Table Lamp", "编织波浪灯罩台灯", ["LS-MT2312"], "Natural woven shade, brass-tone stem and base", "原色编织灯罩，黄铜色灯杆与底座", 1],
  ["ls-mt2454", "t", "Tiered Woven Shade Table Lamp", "收腰草编灯罩台灯", ["LS-MT2454"], "Natural woven shade, dark stem and base", "原色草编灯罩，深色灯杆与底座", 1],
  ["ls-mt2683", "t", "Rattan Mushroom Table Lamp", "藤编蘑菇台灯", ["LS-MT2683"], "Natural rattan", "原色藤编", 1],
  ["ls-mt2600", "t", "Drum Shade Table Lamp", "圆筒布罩台灯", ["LS-MT2600"], "White shade with black trim, black and brass-tone stem", "白色灯罩配黑边，黑色与黄铜色灯杆", 1],
  ["ls-mt2601", "t", "Twin Shade Table Lamp", "双头布罩台灯", ["LS-MT2601"], "Two white shades with black trim, black and brass-tone stem", "两个白色灯罩配黑边，黑色与黄铜色灯杆", 1],
  ["glass-ball-lamp", "t", "Stacked Glass Ball Table Lamp", "叠珠玻璃台灯", [], "Coloured glass balls with a grey or beige shade", "彩色玻璃球灯身，灰色或米色灯罩", 2],
  ["ls-mt2628", "t", "Square Base Table Lamp", "方形底座台灯", ["LS-MT2628B"], "White shade, black stem and base", "白色灯罩，黑色灯杆与底座", 1],
  ["ls-mt2658", "t", "Wood-Tone Base Table Lamp", "木纹底座布罩台灯", ["LS-MT2658"], "White shade, fluted wood-tone base", "白色灯罩，竖纹木色底座", 1],
  ["ls-mt2691", "t", "Woven Base Table Lamp", "编织底座台灯", ["LS-MT2691"], "Linen-look shade, natural woven base", "亚麻质感灯罩，原色编织底座", 1],
  ["ribbed-glass-lamp", "t", "Ribbed Glass Table Lamp", "竖纹玻璃台灯", [], "Green, amber, light green and pink ribbed glass", "绿色、琥珀色、浅绿色、粉色竖纹玻璃", 2],
  ["ls-mt2684", "t", "Ribbed Glass Base Table Lamp", "竖纹玻璃底座台灯", ["LS-MT2684", "LS-MT2684G", "LS-MT2684Y", "LS-MT2684B"], "Pink, green (G), amber (Y) and silver-tone (B) glass base", "粉色、绿色 (G)、琥珀色 (Y)、银色 (B) 玻璃底座", 3],
  ["ls-mt2689", "t", "Arc Arm Table Lamp", "弧形臂台灯", ["LS-MT2689", "LS-MT2689A", "LS-MT2689B"], "Black arm and base; three bulb shapes are shown", "黑色灯臂与底座，图示三种灯泡造型", 2],
  ["ls-mt2686", "t", "Glass Dome Table Lamp", "玻璃罩台灯", ["LS-MT2686T", "LS-MT2686G"], "Amber (T) and green (G) glass; a pink version with gold-tone stem is also shown", "琥珀色 (T)、绿色 (G) 玻璃，另有粉色配金色灯杆款", 3],
  ["ls-mt2666", "t", "Marbled Glass Globe Table Lamp", "云石纹玻璃球台灯", ["LS-MT2666W", "LS-MT2666G"], "White (W) and yellow-green (G) marbled glass, black arm", "白色 (W) 与黄绿色 (G) 云石纹玻璃，黑色灯臂", 2],
  ["ls-mt2678", "t", "Leaning Tripod Table Lamp", "斜杆三脚台灯", ["LS-MT2678B", "LS-MT2678W", "LS-MT2678Y"], "Black (B), white (W), yellow with wood-tone stem (Y)", "黑色 (B)、白色 (W)、黄色配木色灯杆 (Y)", 3],
  // Floor lamps
  ["ls-pcf2429", "f", "Dome Shade Floor Lamp", "圆顶灯罩落地灯", ["LS-PCF2429-B"], "Black shade, stem and base", "黑色灯罩、灯杆与底座", 1],
  ["ls-pcf2473", "f", "Leaning Tripod Floor Lamp", "斜杆三脚落地灯", ["LS-PCF2473W", "LS-PCF2473Y"], "White (W), yellow with wood-tone stem (Y)", "白色 (W)、黄色配木色灯杆 (Y)", 2],
  ["ls-pcf2457", "f", "Three-Light Floor Lamp", "三头落地灯", ["LS-PCF2457"], "Black stem and base, white glass shades", "黑色灯杆与底座，白色玻璃灯罩", 1],
  ["ls-pcf2433", "f", "Arc Reading Floor Lamp", "弧形阅读落地灯", ["LS-PCF2433"], "Black shade, stem and base", "黑色灯罩、灯杆与底座", 1],
  ["arc-table-floor", "f", "Arc Floor Lamp with Side Table", "带边几弧形落地灯", [], "Patterned shade, black frame, wood-tone table", "花纹灯罩，黑色灯架，木色边几", 1],
  ["ls-pcf2476", "f", "Tripod Floor Lamp", "三脚落地灯", ["LS-PCF2476"], "White drum shade, wood-tone legs", "白色圆筒灯罩，木色三脚架", 1],
  ["ls-pcf2468", "f", "Woven Column Floor Lamp", "编织立柱落地灯", ["LS-PCF2468B"], "Black (B); orange, green and brown versions are also shown", "黑色 (B)，另有橙色、绿色、棕色款", 4],
];

function buildLamp([photoId, typeKey, name, nameZh, models, finish, finishZh, photoCount]: LampRow): ProductItem {
  const kind = LAMP_TYPES[typeKey];
  const gallery = photos("lux", photoId, photoCount);
  const hasCode = models.length > 0;
  const codes = models.join(", ");
  const codesZh = models.join("、");

  return {
    id: `lamp-${photoId}`,
    name: hasCode ? `${name} (${models[0]})` : name,
    nameZh: hasCode ? `${nameZh} (${models[0]})` : nameZh,
    category: kind.category,
    categoryZh: kind.categoryZh,
    categoryKey: kind.categoryKey,
    modes: ["buy"],
    image: gallery[0],
    gallery,
    tagline: hasCode ? `${codes} · ${finish}` : finish,
    taglineZh: hasCode ? `${codesZh} · ${finishZh}` : finishZh,
    description: hasCode
      ? `${name} from the 2024-2025 decorative lighting catalogue. Model codes: ${codes}. Finishes shown: ${finish}. Wattage, lamp holder and dimensions are provided with the quotation.`
      : `${name} from the 2024-2025 decorative lighting catalogue. The catalogue shows this lamp without a printed model code; please quote the photo when you enquire. Finishes shown: ${finish}.`,
    descriptionZh: hasCode
      ? `2024-2025 装饰灯具目录产品：${nameZh}。型号：${codesZh}。图示颜色：${finishZh}。功率、灯头规格与尺寸随报价提供。`
      : `2024-2025 装饰灯具目录产品：${nameZh}。目录中未标注型号，咨询时请以图片为准。图示颜色：${finishZh}。`,
    specs: [
      {
        label: "Model",
        labelZh: "型号",
        value: hasCode ? codes : "Not printed in catalogue",
        valueZh: hasCode ? codesZh : "目录未标注",
      },
      { label: "Type", labelZh: "类型", value: kind.type.en, valueZh: kind.type.zh },
      { label: "Finish shown", labelZh: "图示颜色", value: finish, valueZh: finishZh },
      {
        label: "Technical data",
        labelZh: "技术参数",
        value: "Provided with quotation",
        valueZh: "随报价提供",
      },
    ],
    features: [
      hasCode
        ? `Available versions: ${codes}`
        : "Ask for this lamp by its photo; no model code is printed",
    ],
    featuresZh: [hasCode ? `可选款式：${codesZh}` : "目录未标注型号，请以图片咨询"],
  };
}

/* -------------------------------------------------------------------------- */
/*  Doors                                                                       */
/* -------------------------------------------------------------------------- */

const DOOR_COLORS: Record<string, string> = {
  星巴咖啡: "Coffee Brown",
  摩卡灰: "Mocha Grey",
  慕尼黑: "Munich Black",
  香槟金: "Champagne Gold",
  皇家柚木: "Royal Teak",
  珠光白: "Pearl White",
};

const DOOR_CRAFTS: Record<string, string> = {
  格条: "Glass grille bars",
  "格条+饰花": "Grille bars with decorative inserts",
  "格条+腰带": "Grille bars with a waist band",
  中国风: "Chinese-style design",
  工艺玻璃: "Art glass",
  中国画: "Chinese painting glass",
};

const DOOR_TYPES = {
  S: {
    en: "Aluminium Sliding Door",
    zh: "铝合金推拉门",
    series: { en: "Sliding Doors series", zh: "推拉门系列" },
  },
  H: {
    en: "Aluminium Hinged Door",
    zh: "铝合金平开门",
    series: { en: "Vertical Hinged Doors series", zh: "平开门系列" },
  },
} as const;

// [model number, type, versions shown in the catalogue as [colour, craft]]
type DoorRow = [number, keyof typeof DOOR_TYPES, [string, string][]];

const DOOR_ROWS: DoorRow[] = [
  [1, "S", [["星巴咖啡", "格条"]]],
  [2, "S", [["摩卡灰", "格条"]]],
  [3, "S", [["慕尼黑", "格条"]]],
  [4, "S", [["香槟金", "格条"]]],
  [5, "S", [["香槟金", "格条"]]],
  [6, "S", [["香槟金", "格条+饰花"]]],
  [7, "S", [["香槟金", "格条"]]],
  [8, "S", [["香槟金", "格条+饰花"]]],
  [9, "S", [["香槟金", "格条+饰花"]]],
  [10, "S", [["香槟金", "格条+饰花"]]],
  [11, "S", [["香槟金", "格条+饰花"]]],
  [12, "S", [["香槟金", "格条+饰花"]]],
  [13, "S", [["慕尼黑", "格条"]]],
  [14, "S", [["慕尼黑", "格条+腰带"]]],
  [15, "S", [["慕尼黑", "格条+饰花"]]],
  [16, "S", [["慕尼黑", "格条+饰花"]]],
  [17, "S", [["慕尼黑", "格条+饰花"]]],
  [18, "S", [["慕尼黑", "格条+饰花"]]],
  [19, "S", [["慕尼黑", "格条+饰花"]]],
  [20, "S", [["慕尼黑", "格条+饰花"]]],
  [21, "S", [["慕尼黑", "格条+饰花"]]],
  [22, "S", [["皇家柚木", "中国风"]]],
  [23, "S", [["皇家柚木", "格条+饰花"]]],
  [24, "S", [["皇家柚木", "格条+饰花"]]],
  [25, "S", [["皇家柚木", "中国风"]]],
  [26, "S", [["皇家柚木", "格条+饰花"]]],
  [27, "S", [["皇家柚木", "格条+饰花"]]],
  [28, "S", [["珠光白", "格条+饰花"]]],
  [29, "S", [["珠光白", "格条+饰花"]]],
  [30, "S", [["珠光白", "格条+饰花"]]],
  [31, "H", [["慕尼黑", "格条"]]],
  [32, "H", [["慕尼黑", "格条"]]],
  [33, "H", [["慕尼黑", "格条+饰花"]]],
  [34, "H", [["慕尼黑", "格条"]]],
  [35, "H", [["慕尼黑", "格条+饰花"]]],
  [36, "H", [["慕尼黑", "格条+饰花"]]],
  [37, "H", [["慕尼黑", "格条+饰花"]]],
  [38, "H", [["慕尼黑", "格条+饰花"]]],
  [39, "H", [["慕尼黑", "格条+饰花"]]],
  [40, "H", [["慕尼黑", "格条+饰花"]]],
  [41, "H", [["慕尼黑", "格条+饰花"]]],
  [42, "H", [["慕尼黑", "格条+饰花"]]],
  // The last catalogue page shows YJ-043, 044, 046 and 051 again in two more colours.
  [43, "H", [["珠光白", "格条"], ["摩卡灰", "格条+饰花"], ["星巴咖啡", "工艺玻璃"]]],
  [44, "H", [["珠光白", "格条"], ["摩卡灰", "格条+饰花"], ["星巴咖啡", "中国画"]]],
  [45, "H", [["珠光白", "格条+饰花"]]],
  [46, "H", [["珠光白", "格条+饰花"], ["摩卡灰", "格条+饰花"], ["星巴咖啡", "格条+饰花"]]],
  [47, "H", [["珠光白", "格条+饰花"]]],
  [48, "H", [["香槟金", "格条"]]],
  [49, "H", [["香槟金", "格条+饰花"]]],
  [50, "H", [["香槟金", "格条+饰花"]]],
  [51, "H", [["香槟金", "格条+饰花"], ["摩卡灰", "格条"], ["星巴咖啡", "格条+饰花"]]],
  [52, "H", [["香槟金", "格条+饰花"]]],
  [53, "H", [["皇家柚木", "格条+饰花"]]],
  [54, "H", [["皇家柚木", "格条+饰花"]]],
  [55, "H", [["皇家柚木", "格条+饰花"]]],
  [56, "H", [["皇家柚木", "格条+饰花"]]],
  [57, "H", [["皇家柚木", "工艺玻璃"]]],
];

function buildDoor([number, typeKey, versions]: DoorRow): ProductItem {
  const type = DOOR_TYPES[typeKey];
  const model = `YJ-${String(number).padStart(3, "0")}`;
  const gallery = photos("doors", model.toLowerCase(), versions.length);
  const shownEn = versions.map(([color, craft]) => `${DOOR_COLORS[color]} (${DOOR_CRAFTS[craft].toLowerCase()})`);
  const shownZh = versions.map(([color, craft]) => `${color}（${craft}）`);
  const single = versions.length === 1;
  const [firstColor] = versions[0];

  return {
    id: `door-${model.toLowerCase()}`,
    name: single ? `${type.en} ${model}, ${DOOR_COLORS[firstColor]}` : `${type.en} ${model}`,
    nameZh: single ? `${type.zh} ${model}（${firstColor}）` : `${type.zh} ${model}`,
    category: "Doors & Windows",
    categoryZh: "高端门窗定制",
    categoryKey: "doors",
    modes: ["buy"],
    image: gallery[0],
    gallery,
    tagline: `${type.series.en} · ${shownEn.join("; ")}`,
    taglineZh: `${type.series.zh} · ${shownZh.join("；")}`,
    description: `${type.en} ${model} from the YUE JIA customized high-end doors and windows catalogue (Foshan, China), ${type.series.en}. Shown in: ${shownEn.join("; ")}. Doors are made to measure; size and glass options are confirmed with the quotation. Colours in photos may differ slightly from the real product.`,
    descriptionZh: `悦家门业（中国·佛山）高端门窗定制目录，${type.series.zh}，型号 ${model}。图示款式：${shownZh.join("；")}。门体按尺寸定制，尺寸与玻璃选项随报价确认。因印刷原因，图片颜色与实物可能略有差别，以实物为准。`,
    specs: [
      { label: "Model", labelZh: "型号", value: model, valueZh: model },
      { label: "Type", labelZh: "类型", value: type.series.en, valueZh: type.series.zh },
      {
        label: single ? "Colour" : "Colours shown",
        labelZh: single ? "颜色" : "图示颜色",
        value: versions.map(([color]) => DOOR_COLORS[color]).join(", "),
        valueZh: versions.map(([color]) => color).join("、"),
      },
      {
        label: "Glass design",
        labelZh: "工艺",
        value: [...new Set(versions.map(([, craft]) => DOOR_CRAFTS[craft]))].join("; "),
        valueZh: [...new Set(versions.map(([, craft]) => craft))].join("；"),
      },
      { label: "Frame", labelZh: "型材", value: "Aluminium profile", valueZh: "铝型材" },
      { label: "Size", labelZh: "尺寸", value: "Made to measure", valueZh: "按尺寸定制" },
    ],
    features: [
      "Made to measure for your opening",
      single ? `Colour: ${DOOR_COLORS[firstColor]}` : `Shown in ${versions.length} colours`,
    ],
    featuresZh: ["按门洞尺寸定制", single ? `颜色：${firstColor}` : `共 ${versions.length} 种图示颜色`],
  };
}

export const CATALOG_PRODUCTS: ProductItem[] = [
  ...CABINET_ROWS.map(buildCabinet),
  KITCHEN,
  COLOR_CARD,
  ...LAMP_ROWS.map(buildLamp),
  ...DOOR_ROWS.map(buildDoor),
];
