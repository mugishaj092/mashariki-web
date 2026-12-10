import type { ProductItem } from "@/lib/products-data";

// Thinda product ranges, taken from the product pages of the Mashariki Life company
// profile (pages 36-43). The profile shows product families and photos only; it prints
// no model numbers, wattages or dimensions, so none are given here.

const img = (name: string, count: number) =>
  Array.from({ length: count }, (_, i) =>
    i === 0 ? `/products/thinda/${name}.jpg` : `/products/thinda/${name}-${i + 1}.jpg`,
  );

const SERVICE = {
  label: "Service",
  labelZh: "服务",
  value: "Design, supply, installation and maintenance by Thinda",
  valueZh: "Thinda 提供设计、供货、施工与运维",
};
const TECH = {
  label: "Technical data",
  labelZh: "技术参数",
  value: "Provided with the quotation",
  valueZh: "随报价提供",
};
const SUPPLIER = { label: "Supplied by", labelZh: "供应商", value: "Thinda, part of Mashariki Life", valueZh: "Thinda（Mashariki Life 旗下）" };

function product(p: {
  id: string;
  name: string;
  nameZh: string;
  category: string;
  categoryZh: string;
  categoryKey: ProductItem["categoryKey"];
  photos: string[];
  tagline: string;
  taglineZh: string;
  description: string;
  descriptionZh: string;
  type: [string, string];
  features: string[];
  featuresZh: string[];
  modes?: ProductItem["modes"];
}): ProductItem {
  return {
    id: p.id,
    name: p.name,
    nameZh: p.nameZh,
    category: p.category,
    categoryZh: p.categoryZh,
    categoryKey: p.categoryKey,
    modes: p.modes ?? ["buy"],
    image: p.photos[0],
    gallery: p.photos,
    tagline: p.tagline,
    taglineZh: p.taglineZh,
    description: p.description,
    descriptionZh: p.descriptionZh,
    specs: [
      { label: "Product type", labelZh: "产品类型", value: p.type[0], valueZh: p.type[1] },
      SUPPLIER,
      SERVICE,
      TECH,
    ],
    features: p.features,
    featuresZh: p.featuresZh,
  };
}

export const THINDA_PRODUCTS: ProductItem[] = [
  product({
    id: "thinda-smart-street-light",
    name: "Thinda Smart Street Light",
    nameZh: "Thinda 智慧路灯",
    category: "Street & Traffic Lights",
    categoryZh: "道路与交通灯具",
    categoryKey: "street-traffic",
    photos: img("smart-street-light", 4),
    tagline: "Smart dimming, public Wi-Fi, 5G micro base station, security and monitoring on one pole",
    taglineZh: "一根灯杆集成智能调光、公共 Wi-Fi、5G 微基站、安防与监测",
    description:
      "A smart street light pole that combines intelligent lighting with smart dimming, public Wi-Fi, a 5G micro base station, intelligent security, smart environmental monitoring, public address (PA) and emergency rescue. Thinda designs, supplies, installs and maintains smart street lighting for roads, parks and city districts.",
    descriptionZh:
      "智慧路灯将智能调光照明、公共 Wi-Fi、5G 微基站、智能安防、智慧环境监测、公共广播 (PA) 与应急救援集于一杆。Thinda 为道路、园区与城市片区提供智慧路灯的设计、供货、施工与运维。",
    type: ["Smart street light pole", "智慧路灯杆"],
    features: [
      "Intelligent lighting with smart dimming",
      "Public Wi-Fi",
      "5G micro base station",
      "Intelligent security",
      "Smart environmental monitoring",
      "Public address (PA)",
      "Emergency rescue",
    ],
    featuresZh: ["智能调光照明", "公共 Wi-Fi", "5G 微基站", "智能安防", "智慧环境监测", "公共广播 (PA)", "应急救援"],
  }),
  product({
    id: "thinda-road-street-lights",
    name: "Thinda Road Traffic Street Lights",
    nameZh: "Thinda 道路路灯",
    category: "Street & Traffic Lights",
    categoryZh: "道路与交通灯具",
    categoryKey: "street-traffic",
    photos: img("road-street-lights", 6),
    tagline: "Decorative and modern street light poles for roads, walkways and waterfronts",
    taglineZh: "适用于道路、步道与滨水空间的装饰型与现代型路灯",
    description:
      "Street light poles for road lighting, from decorative leaf-shaped poles to slim modern poles for streets, residential roads, walkways and waterfront promenades. Thinda's road lighting work covers design, product supply, construction and maintenance, using energy-saving and low-carbon lighting products.",
    descriptionZh:
      "道路照明路灯，涵盖装饰型叶片造型灯杆及简约现代灯杆，适用于城市道路、住宅区道路、步道与滨水步道。Thinda 道路照明业务涵盖方案设计、产品供货、工程施工与后期运维，采用节能低碳照明产品。",
    type: ["Road and street light poles", "道路路灯"],
    features: [
      "Decorative leaf-shaped poles and modern slim poles",
      "For roads, residential streets, walkways and waterfronts",
      "Energy-saving, low-carbon lighting products",
    ],
    featuresZh: ["装饰型叶片造型灯杆与简约现代灯杆", "适用于道路、住宅区、步道与滨水空间", "节能低碳照明产品"],
  }),
  product({
    id: "thinda-outdoor-lawn-wall-lamps",
    name: "Thinda Outdoor Lawn & Wall Lamps",
    nameZh: "Thinda 户外草坪灯与壁灯",
    category: "Lawn & Landscape Lighting",
    categoryZh: "草坪与园林景观",
    categoryKey: "landscape",
    photos: img("lawn-lamps", 6),
    tagline: "Bollard lawn lamps, garden post lamps and outdoor wall lights, including solar models",
    taglineZh: "草坪柱灯、庭院灯与户外壁灯，含太阳能款",
    description:
      "Outdoor lawn lamps for gardens, paths and terraces: bollard lamps, garden post lamps and outdoor wall lights, including solar-powered wall lights. Suitable for villas, hotels, parks and residential landscapes.",
    descriptionZh:
      "适用于庭院、园路与露台的户外草坪灯：草坪柱灯、庭院灯与户外壁灯，并有太阳能壁灯。适用于别墅、酒店、公园与住宅景观。",
    type: ["Outdoor lawn and wall lamps", "户外草坪灯与壁灯"],
    features: ["Bollard and post lawn lamps", "Outdoor wall lights", "Solar-powered wall light models"],
    featuresZh: ["柱式与杆式草坪灯", "户外壁灯", "太阳能壁灯款式"],
  }),
  product({
    id: "thinda-outdoor-stage-lamps",
    name: "Thinda Outdoor Stage Lamps",
    nameZh: "Thinda 户外舞台灯具",
    category: "Stage & Event Lighting",
    categoryZh: "舞台与演出灯光",
    categoryKey: "stage-events",
    photos: img("stage-lamps", 6),
    tagline: "Moving heads, wash, strobe and par lights for performances, concerts and events",
    taglineZh: "摇头灯、染色灯、频闪灯与帕灯，适用于演出、演唱会与活动",
    description:
      "Stage lamps specially designed for performances, concerts and similar events. They deliver focused and dynamic lighting to enhance visual impact: a highly flexible lighting device that highlights performers, creates atmosphere and enriches stage depth through colour and angle variations. The design balances multi-angle adjustment, beam precision and colour effects.",
    descriptionZh:
      "舞台灯专为演出、演唱会等活动设计，提供聚焦而富有动感的灯光，增强视觉冲击力。作为灵活且表现力强的灯光设备，它通过色彩与角度变化突出表演者、营造氛围并丰富舞台层次；设计兼顾多角度调节、光束精准度与色彩效果。",
    type: ["Stage lighting fixtures", "舞台灯具"],
    features: [
      "Moving head, wash, strobe and par light fixtures",
      "Multi-angle adjustment",
      "Precise, concentrated beams",
      "Colour effects for atmosphere and stage depth",
    ],
    featuresZh: ["摇头灯、染色灯、频闪灯与帕灯", "多角度调节", "光束集中精准", "丰富色彩营造氛围与舞台层次"],
  }),
  product({
    id: "thinda-festival-landscape-lamps",
    name: "Thinda Festival & Landscape Lamps",
    nameZh: "Thinda 节日及景观灯具",
    category: "Decorative & Festive Lighting",
    categoryZh: "装饰与节日彩灯",
    categoryKey: "decorative",
    photos: img("festival-lamps", 8),
    tagline: "Illuminated figures, light sculptures and glowing lamps for festivals, parks and gardens",
    taglineZh: "适用于节日、公园与庭院的造型灯、灯光雕塑与发光灯具",
    description:
      "Festival and landscape lamps for night tourism, parks, shopping streets, hotels and holiday displays. The range shown includes butterfly and flower lamps, dandelion light balls, planet light trees, pinwheel lights, Christmas figures, glowing egg and teardrop lamps, and balloon lamps.",
    descriptionZh:
      "适用于夜游、公园、商业街、酒店与节日布置的节日及景观灯具。图示款式包括蝴蝶与花朵灯、蒲公英灯球、星球灯树、风车灯、圣诞造型灯、发光蛋形灯与水滴灯、气球灯等。",
    type: ["Festival and landscape lamps", "节日及景观灯具"],
    features: [
      "Butterfly, flower and dandelion lights",
      "Planet light trees and pinwheel lights",
      "Christmas and holiday figures",
      "Glowing egg, teardrop and balloon lamps",
    ],
    featuresZh: ["蝴蝶、花朵与蒲公英灯", "星球灯树与风车灯", "圣诞及节日造型灯", "发光蛋形灯、水滴灯与气球灯"],
  }),
  product({
    id: "thinda-indoor-outdoor-led-display",
    name: "Thinda Indoor & Outdoor LED Display Screens",
    nameZh: "Thinda 室内外 LED 显示屏",
    category: "LED Display Screens",
    categoryZh: "LED 显示大屏",
    categoryKey: "led-screens",
    modes: ["buy", "rent"],
    photos: img("led-display", 8),
    tagline: "Flexible, cabinet and transparent LED screens for stages, buildings, shops and control rooms",
    taglineZh: "柔性屏、箱体屏与透明屏，适用于舞台、建筑、商铺与指挥中心",
    description:
      "Indoor and outdoor LED display screens, including flexible LED modules for curved and creative shapes, standard LED cabinets for video walls, and transparent LED screens for glass facades and shop windows. Used for concerts, conferences, stage shows, building facades, shopping malls, exhibitions and control rooms.",
    descriptionZh:
      "室内外 LED 显示屏，包括可弯曲异形的柔性 LED 模组、用于拼接大屏的标准 LED 箱体，以及适用于玻璃幕墙与橱窗的透明 LED 屏。适用于演唱会、会议、舞台演出、建筑外立面、购物中心、展览与指挥中心。",
    type: ["LED display screens", "LED 显示屏"],
    features: [
      "Flexible LED modules for curved and creative shapes",
      "LED cabinets for indoor and outdoor video walls",
      "Transparent LED screens for glass facades",
    ],
    featuresZh: ["柔性 LED 模组，可做弧形与创意造型", "室内外拼接 LED 箱体", "透明 LED 屏，适用于玻璃幕墙"],
  }),
];
