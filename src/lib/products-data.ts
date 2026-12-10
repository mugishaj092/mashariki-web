// Product catalogue data shared by the products page, the product detail pages,
// the site search and the sitemap.
import { CATALOG_PRODUCTS } from "@/lib/catalog-products";
import { THINDA_PRODUCTS } from "@/lib/thinda-products";

export const WHATSAPP_NUMBER = "250795844021";

export type ProcurementMode = "all" | "buy" | "rent";

export interface ProductItem {
  id: string;
  name: string;
  nameZh: string;
  category: string;
  categoryZh: string;
  categoryKey?:
    | "led-screens"
    | "solar-storage"
    | "stage-events"
    | "street-traffic"
    | "decorative"
    | "indoor-home"
    | "landscape"
    | "building-facade"
    | "bathroom-home"
    | "doors"
    | (string & {});
  pricingNote?: string;
  pricingNoteZh?: string;
  modes: ("buy" | "rent")[];
  image: string;
  gallery?: string[];
  tagline: string;
  taglineZh: string;
  description: string;
  descriptionZh: string;
  buyPrice?: string;
  buyUnit?: string;
  buyUnitZh?: string;
  rentPrice?: string;
  rentUnit?: string;
  rentUnitZh?: string;
  badge?: string;
  badgeZh?: string;
  specs: { label: string; labelZh: string; value: string; valueZh: string }[];
  features: string[];
  featuresZh: string[];
  rentalPerks?: string[];
  rentalPerksZh?: string[];
}

export const PRODUCTS: ProductItem[] = [
  {
    id: "p29-led-screen",
    name: "Ultra-HD 2.5mm Indoor Stage & Event LED Screen",
    nameZh: "超高清 2.5mm 室内舞台与活动 LED 显示大屏",
    category: "LED Display Screens",
    categoryZh: "LED 显示大屏",
    categoryKey: "led-screens",
    modes: ["buy", "rent"],
    image: "/images/led-indoor-screen.jpg",
    gallery: [
      "/images/led-indoor-screen.jpg",
      "/images/display-screens-led.jpg",
      "/images/stage-screen.jpg",
      "/images/concert-stage.jpg",
    ],
    tagline: "Die-cast magnesium cabinet with 3840Hz ultra-smooth refresh rate",
    taglineZh: "压铸镁合金轻量箱体，3840Hz超高刷新率与无缝弧形拼接",
    description:
      "Broadcast-grade indoor LED display engineered for concerts, corporate conferences, church sanctuaries, and broadcast studios. Features quick-lock rigging, curve adjustability, and front/rear maintenance.",
    descriptionZh:
      "广电级室内专业大屏，适用于大型演唱会、峰会论坛、教堂崇拜及演播厅。具备快速锁扣吊装系统、前后双向快速维护与弧度调节机构。",
    buyPrice: "From $850",
    buyUnit: "per 500x500mm panel",
    buyUnitZh: "每块 500x500mm 箱体",
    rentPrice: "From $95",
    rentUnit: "per m² / event day",
    rentUnitZh: "每平米 / 活动天",
    badge: "Most Popular Rental",
    badgeZh: "热门租赁",
    specs: [
      { label: "Pixel Pitch", labelZh: "像素间距", value: "2.5 mm", valueZh: "2.5 毫米" },
      { label: "Refresh Rate", labelZh: "刷新频率", value: "3,840 Hz", valueZh: "3,840 赫兹" },
      { label: "Brightness", labelZh: "峰值亮度", value: "1,200 nits", valueZh: "1,200 尼特" },
      {
        label: "Cabinet Weight",
        labelZh: "箱体重量",
        value: "7.5 kg / panel",
        valueZh: "7.5 公斤/块",
      },
    ],
    features: [
      "Curvable angle lock mechanism (-5° to +10° convex/concave)",
      "NovaStar A8s receiver card with full HDR10 calibration",
      "Silent fanless cooling architecture for live studios",
    ],
    featuresZh: [
      "高精度弧形锁紧机构（支持 -5° 至 +10° 凹凸内外弧拼接）",
      "搭载诺瓦星云 NovaStar A8s 顶级接收卡，支持 HDR10 色彩校准",
      "演播室级零噪音无风扇自然散热设计",
    ],
    rentalPerks: [
      "Includes NovaStar 4K video processor & distribution",
      "On-site certified LED wall engineer for calibration",
      "Heavy-duty flightcases and ground-stacking rigging truss",
    ],
    rentalPerksZh: [
      "配套提供诺瓦 4K 超高清视频处理器及主备信号分路系统",
      "配备认证视频工程师全程跟场调试与现场技术保障",
      "标配专业演出航空箱与地座/吊装铝合金桁架结构",
    ],
  },
  {
    id: "stadium-outdoor-led",
    name: "Perimeter & Arena Outdoor Waterproof LED Video Wall (4.8mm)",
    nameZh: "体育场馆与户外高亮防水 LED 视频墙 (4.8mm)",
    category: "LED Display Screens",
    categoryZh: "LED 显示大屏",
    categoryKey: "led-screens",
    modes: ["buy", "rent"],
    image: "/products/screens/stadium-led.jpg",
    gallery: [
      "/products/screens/stadium-led.jpg",
      "/images/led-outdoor-screen.jpg",
      "/images/IMG_1779.PNG",
    ],
    tagline: "IP65 weatherproof, 5,500 nits ultra-bright sunlight legibility",
    taglineZh: "IP65 全天候防护，5,500 尼特强光下清晰可见",
    description:
      "Heavy-duty outdoor video wall tailored for sports stadiums, music festivals, public fan parks, and outdoor advertising. Designed to withstand torrential African rains and high humidity.",
    descriptionZh:
      "专为体育场馆、露天音乐节、户外商业广场打造的工业级大屏，能抵御热带暴雨与强紫外线日照环境。",
    buyPrice: "From $1,150",
    buyUnit: "per 500x1000mm panel",
    buyUnitZh: "每块 500x1000mm 箱体",
    rentPrice: "From $120",
    rentUnit: "per m² / event day",
    rentUnitZh: "每平米 / 活动天",
    badge: "Heavy Duty",
    badgeZh: "重载防护",
    specs: [
      {
        label: "Ingress Rating",
        labelZh: "防护等级",
        value: "IP65 Front & Rear",
        valueZh: "前/后 IP65 双重防水",
      },
      { label: "Brightness", labelZh: "峰值亮度", value: "5,500 nits", valueZh: "5,500 尼特" },
      {
        label: "Viewing Angle",
        labelZh: "可视角度",
        value: "140° H / 120° V",
        valueZh: "水平 140° / 垂直 120°",
      },
      { label: "Pixel Pitch", labelZh: "像素间距", value: "4.8 mm", valueZh: "4.8 毫米" },
    ],
    features: [
      "Ultra-high contrast black SMD LEDs with anti-glare masks",
      "Wind-load certified aluminum scaffolding mounts",
      "Redundant signal and power loop backup",
    ],
    featuresZh: [
      "超高对比度黑灯珠搭配抗UV防眩光面罩",
      "抗风载认证重型铝合金支撑与配重支架",
      "双电源与双信号环路热备份，杜绝黑屏隐患",
    ],
    rentalPerks: [
      "Complete outdoor truss structure & safety ballasts",
      "Generator power distribution boxes included",
      "Dedicated tech team on-site throughout the show",
    ],
    rentalPerksZh: [
      "含户外独立安全配重桁架与高强度地锚配件",
      "配供专业发电机配电柜及防雨三相动力配线",
      "专业舞美技术团队全程现场保驾护航",
    ],
  },
  {
    id: "hybrid-solar-inverter",
    name: "Stackable Residential Solar Hybrid Inverter & Storage System (Model TOP-JC2048)",
    nameZh: "堆叠式户用光储一体系统 (TOP-JC2048 / 5kW 逆变器 + 6kW 光伏输入)",
    category: "Solar & Energy Storage",
    categoryKey: "solar-storage",
    categoryZh: "太阳能与储能系统",
    modes: ["buy"],
    image: "/images/product-inverter.jpg",
    gallery: [
      "/images/product-inverter.jpg",
      "/images/solar-home-diagram.jpg",
    ],
    tagline:
      "Integrated 5kW pure sine inverter, 6000W MPPT solar input (99.99% efficiency) & stackable LiFePO4",
    taglineZh: "集成 5kW 纯正弦波逆变器，6000W 双向 MPPT 光伏输入（99.99%效率），支持4组电池堆叠",
    description:
      "All-in-one residential energy storage and solar hybrid system developed by Hubei Top Electric Power. Integrates a 5,000W rated (6,000W peak) pure sine wave inverter, 6000W high-voltage MPPT solar controller (120–450Vdc, 500Vdc max), and pairs with up to 4 stackable LiFePO4 battery modules for a total 20.48 kWh capacity. Delivers >90% DC-AC conversion efficiency with seamless home UPS backup.",
    descriptionZh:
      "拓普电力官方研发的高集成度户用光储一体系统，集成 5,000W 额定（6,000W 峰值）纯正弦波逆变器、6000W 高压 MPPT 光伏控制器（120–450Vdc，最高耐压 500Vdc，追踪效率 99.99%），并可平滑堆叠 4 组磷酸铁锂电池模块达到 20.48 kWh 总容量。DC-AC 转换效率高达 90% 以上，为家庭和别墅提供全天候不间断绿色供电。",
    buyPrice: "From $1,450",
    buyUnit: "system unit (5-yr factory warranty)",
    buyUnitZh: "套 (5年官方原厂质保)",
    badge: "Energy Efficient",
    badgeZh: "清洁能源",
    specs: [
      {
        label: "Inverter Output",
        labelZh: "逆变输出",
        value: "5,000W Rated / 6,000W Peak",
        valueZh: "5,000W 额定 / 6,000W 峰值",
      },
      {
        label: "Max PV Input",
        labelZh: "光伏输入",
        value: "6,000W (120~450Vdc, 18A)",
        valueZh: "6,000W (120~450Vdc, 18A)",
      },
      {
        label: "MPPT Efficiency",
        labelZh: "MPPT效率",
        value: "99.99% Efficiency (1 MPPT)",
        valueZh: "99.99% 跟踪效率 (1路MPPT)",
      },
      {
        label: "AC Voltage & Wave",
        labelZh: "交流输出",
        value: "220Vac Single-Phase Pure Sine Wave",
        valueZh: "220Vac 单相纯正弦波 (50/60Hz)",
      },
      {
        label: "Conversion Efficiency",
        labelZh: "转换效率",
        value: "> 90% DC-AC Inversion",
        valueZh: "> 90% DC-AC 逆变效率",
      },
      {
        label: "Dimensions",
        labelZh: "整机尺寸",
        value: "650 × 470 × 850 mm (Floor-standing)",
        valueZh: "650 × 470 × 850 毫米 (落地式)",
      },
    ],
    features: [
      "Integrated 6000W solar MPPT charger and 5000W bidirectional pure sine wave inverter",
      "Supports up to 4 stackable 51.2V LiFePO4 battery modules (up to 20.48 kWh nominal energy)",
      "Floor-standing compact footprint with 0–60°C charge and -20–60°C discharge capability",
      "Full-featured LCD display and intelligent cloud telemetry monitoring",
    ],
    featuresZh: [
      "一体化集成 6000W MPPT 光伏充电模块与 5000W 双向纯正弦波逆变器",
      "支持多达 4 组 51.2V 磷酸铁锂电池模块垂直堆叠扩展（总容量高达 20.48 kWh）",
      "紧凑型落地安装设计，支持 0–60°C 充电与 -20–60°C 宽温放电",
      "全功能高清数显大屏与智能云端远程遥测监控平台",
    ],
  },
  {
    id: "lifepo4-battery-storage",
    name: "Base-Station & Server Rack-Mounted LiFePO4 Battery Module (ES48100-4U / ES48200-6U)",
    nameZh: "基站与机架式磷酸铁锂储能电池系统 (ES48100-4U / ES48200-6U)",
    category: "Solar & Energy Storage",
    categoryKey: "solar-storage",
    categoryZh: "太阳能与储能系统",
    modes: ["buy"],
    image: "/images/solar-home-diagram.jpg",
    gallery: [
      "/images/solar-home-diagram.jpg",
    ],
    tagline:
      "51.2V 100Ah/200Ah standard 19-inch rack, Huasu BMS with built-in perfluorohexanone fire suppression",
    taglineZh: "51.2V 100Ah/200Ah 标准 19寸机架式，华宿 BCU/BMU 架构并内置全氟己酮自动灭火",
    description:
      "Standard 19-inch telecom and server rack-mountable LiFePO4 battery series engineered by Hubei Top Electric Power. Models include ES48100-4U (5.12kWh, 4U rack, 45kg) and ES48200-6U (10.24kWh, 6U rack, 90kg). Features Huasu BCU master/BMU slave control, CCS integrated busbars with FPC full-point temperature sensing, internal non-pressurized perfluorohexanone fire suppression, and >6,000 cycle lifespan at 80% DOD.",
    descriptionZh:
      "拓普电力官方研发制造的标准 19 英寸机架式基站储能锂电池系统，涵盖 ES48100-4U（5.12kWh，4U高，45kg）与 ES48200-6U（10.24kWh，6U高，90kg）。搭载华宿 BCU 主控与 BMU 从控，断电保留近百条故障记录；采用 CCS 集成母排与 FPC 全点位感温采集，电池包内部预置无压全氟己酮灭火模块，80% DOD 下深循环寿命超过 6,000 次，设计服役年限长达 10 年。",
    buyPrice: "From $1,180",
    buyUnit: "per 5.12kWh 4U module",
    buyUnitZh: "每套 5.12kWh 4U标准机箱",
    badge: "State Grid Qualified",
    badgeZh: "国家电网认证",
    specs: [
      {
        label: "Nominal Voltage",
        labelZh: "标称电压",
        value: "51.2V (40V ~ 58.4V operating range)",
        valueZh: "51.2V (工作电压 40V ~ 58.4V)",
      },
      {
        label: "Rated Energy",
        labelZh: "额定能量",
        value: "5,120Wh (ES48100-4U) / 10,240Wh (ES48200-6U)",
        valueZh: "5,120Wh (4U) / 10,240Wh (6U)",
      },
      {
        label: "Form Factor",
        labelZh: "外形规格",
        value: 'Standard 19" Rack-Mount (4U / 6U)',
        valueZh: "标准 19 英寸机架式 (4U / 6U)",
      },
      {
        label: "Cycle Life",
        labelZh: "循环寿命",
        value: "≥ 6,000 Cycles @ 80% DOD (10-yr service life)",
        valueZh: "≥ 6,000 次 (80% DOD，10年设计寿命)",
      },
      {
        label: "BMS Architecture",
        labelZh: "BMS架构",
        value: "Huasu BCU Master + BMU Slave Control",
        valueZh: "华宿 BCU 主控 + BMU 从控",
      },
      {
        label: "Safety Suppression",
        labelZh: "安全消防",
        value: "Internal Perfluorohexanone Fire Capsule",
        valueZh: "PACK 内部预装全氟己酮自动灭火模块",
      },
      {
        label: "Communication",
        labelZh: "通讯接口",
        value: "RS232, RS485, CAN (Multi-Inverter Protocol)",
        valueZh: "RS232 / RS485 / CAN (多品牌逆变协议)",
      },
      {
        label: "Operating Temp",
        labelZh: "工作温度",
        value: "-20°C ~ 60°C (Storage: -10°C ~ 50°C)",
        valueZh: "-20°C ~ 60°C (存储: -10°C ~ 50°C)",
      },
    ],
    features: [
      "Compatible with all mainstream hybrid inverters with plug-and-play RS485/CAN protocols",
      "Non-pressurized perfluorohexanone fire-suppression module installed directly inside PACK",
      "CCS integrated busbar with FPC full-point individual cell temperature monitoring",
      "Scalable multi-unit parallel connection up to 160kWh for telecom stations and server rooms",
    ],
    featuresZh: [
      "全面兼容市场主流光储逆变器品牌，即插即用 RS485 与 CAN 通讯协议",
      "电池包内部直接加装专用无压全氟己酮自动灭火装置，阻断电芯热失控扩散",
      "CCS 集成铜排搭配 FPC 柔性线路板全点位高精度采集电芯温度与电压",
      "支持多台机架模块无缝并联扩展至 160kWh 以上，满足大型数据机房与基站供电",
    ],
  },
  {
    id: "solar-panels-bifacial",
    name: "Tier-1 Monocrystalline Bifacial Solar PV Panels (580W - 650W)",
    nameZh: "一级双面双玻单晶太阳能光伏板 (580W - 650W)",
    category: "Solar & Energy Storage",
    categoryZh: "太阳能与储能系统",
    modes: ["buy"],
    image: "/images/longi-panel.jpg",
    gallery: [
      "/images/longi-panel.jpg",
      "/images/green-energy-solar.jpg",
    ],
    tagline: "TopCon 16BB cell architecture with up to +25% rear albedo gain",
    taglineZh: "TopCon 16BB 多主栅高效电池片，背面反射增益高达 25%",
    description:
      "Ultra-high efficiency monocrystalline double-glass photovoltaic modules manufactured under strict tier-1 quality controls. Generates solar power from both front and ground reflection.",
    descriptionZh:
      "国际 Tier-1 级双面双玻单晶组件，正反两面均可吸收太阳光发电，在东非高日照环境下综合发电量显著领先。",
    buyPrice: "From $135",
    buyUnit: "per panel (pallets of 36)",
    buyUnitZh: "每块 (36块整托起订)",
    specs: [
      {
        label: "Rated Power",
        labelZh: "额定功率",
        value: "580W - 650W",
        valueZh: "580瓦 - 650瓦",
      },
      { label: "Module Efficiency", labelZh: "组件转换率", value: "22.8%", valueZh: "22.8%" },
      {
        label: "Warranty",
        labelZh: "质保承诺",
        value: "25-yr product / 30-yr power",
        valueZh: "25年产品 / 30年功率线性",
      },
      {
        label: "Glass Structure",
        labelZh: "玻璃工艺",
        value: "2.0mm + 2.0mm Dual Tempered",
        valueZh: "2.0mm + 2.0mm 双层半钢化",
      },
    ],
    features: [
      "Anti-PID and anti-LID degradation reduction technology",
      "High mechanical load capacity (5400 Pa snow / 2400 Pa wind)",
      "Optimized for East Africa's high-irradiance equatorial climate",
    ],
    featuresZh: [
      "抗 PID 与抗 LID 低衰减技术，长期衰减率远低于行业平均",
      "通过 5400Pa 正向雪载荷与 2400Pa 背向风载荷权威测试",
      "针对东非赤道强日照和高温环境专门优化耐候性能",
    ],
  },
  {
    id: "stage-moving-head-beam",
    name: "Professional 380W Moving Head Beam / Spot / Wash Stage Light",
    nameZh: "专业 380W 三合一摇头光束灯 (Beam / Spot / Wash)",
    category: "Stage & Event Lighting",
    categoryZh: "舞台与演出灯光",
    categoryKey: "stage-events",
    modes: ["buy"],
    image: "/images/stage-moving-light.jpg",
    gallery: [
      "/images/stage-moving-light.jpg",
      "/images/stage-lighting.jpg",
      "/images/stage-concert.jpg",
    ],
    tagline: "Razor-sharp 2.5° aerial beams, 16-facet prism, and rich color wheels",
    taglineZh: "2.5° 锐利空中光束，16棱镜多层叠加与丰富图案轮效果",
    description:
      "Industry-standard moving head fixture for live music concerts, indoor stadiums, weddings, and worship centers. Delivers explosive aerial beam effects, vibrant color mixing, and strobe pulses.",
    descriptionZh:
      "主流演唱会、剧场剧院、大型婚礼及演播室必备的重磅电脑摇头灯，光柱饱满透亮，棱镜爆发力极强。",
    buyPrice: "From $480",
    buyUnit: "per unit (paired flightcase)",
    buyUnitZh: "台 (两台一装航空箱)",
    badge: "Event Essential",
    badgeZh: "演出必备",
    specs: [
      {
        label: "Lamp Source",
        labelZh: "光源灯泡",
        value: "380W High-Intensity Discharge",
        valueZh: "380W 欧司朗高强度放电泡",
      },
      {
        label: "Beam Angle",
        labelZh: "光束角度",
        value: "2.5° - 38° Linear Zoom",
        valueZh: "2.5° 至 38° 线性变焦",
      },
      {
        label: "DMX Channels",
        labelZh: "控制通道",
        value: "16 / 20 Channels (DMX512 / RDM)",
        valueZh: "16 / 20 通道 (DMX512 / RDM)",
      },
      {
        label: "Color Wheel",
        labelZh: "颜色盘",
        value: "14 Colors + Open / Split Effect",
        valueZh: "14 色 + 白光 / 半色双向彩虹",
      },
    ],
    features: [
      "Bi-directional rotating 8-facet and 16-facet layered prisms",
      "17 Fixed gobos + 7 rotating glass gobos with shake effect",
      "Ultra-quiet high-speed three-phase pan and tilt motors",
    ],
    featuresZh: [
      "8 棱镜与 16 蜂窝棱镜可双向旋转与自由叠加放大",
      "17 个金属固定图案 + 7 个可旋转玻璃图案盘，支持图案抖动效果",
      "超静音高速三相步进电机，X/Y 轴定位精准平滑",
    ],
  },
  {
    id: "arena-stage-truss-system",
    name: "Concert Arena Stage Lighting Truss Rig & Par Fixture Package",
    nameZh: "大型演唱会铝合金舞台桁架与高亮 LED 帕灯整套系统",
    category: "Stage & Event Lighting",
    categoryZh: "舞台与演出灯光",
    categoryKey: "stage-events",
    modes: ["buy"],
    image: "/images/concert-stage.jpg",
    gallery: [
      "/images/concert-stage.jpg",
      "/images/stage-rigging.jpg",
      "/images/stage_concert_groove.jpg",
    ],
    tagline: "Turnkey aluminium truss arch, motorized hoists, and lighting setup",
    taglineZh: "航空级 6082-T6 铝合金灯架、电动葫芦升降与全套染色帕灯",
    description:
      "Complete concert stage production kit featuring modular heavy-duty aluminium box trussing, electric chain hoists, high-output LED wash par cans, blinders, and digital DMX control console.",
    descriptionZh:
      "包含重型插销式铝合金桁架龙门架、电动环链葫芦、高功率 RGBW LED 帕灯、观众观众面光灯及调光控台在内的整套演出解决方案。",
    buyPrice: "Custom Turnkey",
    buyUnit: "engineered stage design",
    buyUnitZh: "按舞台尺寸深化报价",
    badge: "Turnkey Package",
    badgeZh: "一站式整包",
    specs: [
      {
        label: "Truss Material",
        labelZh: "桁架材质",
        value: "6082-T6 Aviation Aluminium",
        valueZh: "6082-T6 航空铝合金",
      },
      {
        label: "Span Capacity",
        labelZh: "最大跨度",
        value: "Up to 24 meters clear span",
        valueZh: "跨度最大可达 24 米无立柱",
      },
      {
        label: "Load Rating",
        labelZh: "额定荷载",
        value: "1,200 kg distributed load",
        valueZh: "1,200 公斤均布荷载",
      },
      {
        label: "Control Console",
        labelZh: "控制控台",
        value: "MA2 / Avolites Compatible",
        valueZh: "MA2 / 珍珠 Avolites 标准协议",
      },
    ],
    features: [
      "TÜV safety certified structural pins and conical couplers",
      "Modular components configurable into square, roof, or circle grids",
      "Includes motorized remote-controlled variable speed hoists",
    ],
    featuresZh: [
      "通过德国 TÜV 安全承重认证锥形连接插销",
      "模块化标准件，可自由组合为方框门字架、人字顶篷或圆形灯圈",
      "配备无线遥控多路同升同降电动葫芦",
    ],
  },
  {
    id: "solar-smart-street-light",
    name: "All-in-One Solar LED Street Light with Radar Motion Sensor",
    nameZh: "一体化太阳能智能 LED 路灯 (带雷达微波感应)",
    category: "Street & Traffic Lights",
    categoryZh: "道路与交通灯具",
    categoryKey: "street-traffic",
    modes: ["buy"],
    image: "/images/smart-street-lamp.jpg",
    gallery: [
      "/images/smart-street-lamp.jpg",
      "/images/smart-city-network.jpg",
    ],
    tagline: "Zero electric bills, 18,000 lumens, and 5-night rainy day backup",
    taglineZh: "零电费自主供电，18,000 流明超亮输出，连阴雨5天正常亮灯",
    description:
      "Autonomous solar street luminaire integrating high-efficiency monocrystalline solar panels, LiFePO4 storage battery, intelligent MPPT controller, and Philips Lumileds chips. Ideal for highways, residential streets, and rural roads.",
    descriptionZh:
      "将高效光伏板、磷酸铁锂电池、MPPT智能控制器与飞利浦高亮芯片融为一体，彻底摆脱开沟埋线烦恼，广泛应用于市政公路、工业园区及社区道路。",
    buyPrice: "From $180",
    buyUnit: "unit (3-yr warranty)",
    buyUnitZh: "套 (3年原厂质保)",
    badge: "Municipal Standard",
    badgeZh: "市政标准",
    specs: [
      {
        label: "Luminous Output",
        labelZh: "光通量",
        value: "18,000 lm (120W Equivalent)",
        valueZh: "18,000 流明 (等效120W金卤灯)",
      },
      {
        label: "Ingress Rating",
        labelZh: "防护等级",
        value: "IP66 Waterproof & Dustproof",
        valueZh: "IP66 防水防尘",
      },
      {
        label: "Battery Life",
        labelZh: "电池寿命",
        value: "> 8 Years (LiFePO4)",
        valueZh: "> 8 年 (磷酸铁锂)",
      },
      {
        label: "Pole Height",
        labelZh: "适用杆高",
        value: "6m - 10m Recommended",
        valueZh: "建议 6米 - 10米",
      },
    ],
    features: [
      "Smart microwave radar automatically dims when road is vacant",
      "Die-cast aluminium unibody with anti-corrosion electrostatic coating",
      "Zero underground cabling or trenching required",
    ],
    featuresZh: [
      "智能微波雷达感应：无人时低功耗微光，车辆行人经过时全亮",
      "一体化压铸铝外壳搭配户外静电防腐粉末喷涂，防锈抗暴风雨",
      "无需破路开挖埋线，一人即可轻松安装于灯杆或墙体",
    ],
  },
  {
    id: "architectural-facade-lighting",
    name: "Architectural Building Facade High-Power DMX Wall Washer Lights",
    nameZh: "建筑楼体亮化大功率 DMX 全彩洗墙灯与投光灯",
    category: "Building & Facade Lighting",
    categoryZh: "建筑立面与亮化照明",
    categoryKey: "building-facade",
    modes: ["buy"],
    image: "/images/city-led-aerial.jpg",
    gallery: [
      "/images/city-led-aerial.jpg",
      "/brands/thinda/cctv.jpg",
      "/brands/thinda/chongqing.jpg",
    ],
    tagline: "Transform city skylines and commercial headquarters with dynamic illumination",
    taglineZh: "赋能城市天际线与商业总部大厦，呈现绚丽梦幻的动态灯光秀",
    description:
      "High-power linear LED wall washers and narrow-beam architectural floodlights engineered to illuminate hotel facades, bridges, stadiums, and municipal monuments with millions of synchronized colors.",
    descriptionZh:
      "专为地标建筑、五星级酒店立面、桥梁及市政雕塑量身打造的大功率防水投光洗墙灯，支持 DMX512 像素级色彩编程与视频联动联动。",
    buyPrice: "From $160",
    buyUnit: "per 1-meter fixture",
    buyUnitZh: "每米大功率灯具",
    badge: "Architectural Grade",
    badgeZh: "建筑级光学",
    specs: [
      {
        label: "Power Rating",
        labelZh: "额定功率",
        value: "72W / 108W Cree RGBW",
        valueZh: "72W / 108W 科锐 Cree RGBW",
      },
      {
        label: "Beam Angle",
        labelZh: "出光角度",
        value: "10° x 60° Asymmetric / 15° Narrow",
        valueZh: "10° x 60° 偏光 / 15° 窄角度",
      },
      {
        label: "Protection",
        labelZh: "防护等级",
        value: "IP67 & 10kV Surge Protection",
        valueZh: "IP67 防水与 10kV 防雷防浪涌",
      },
      {
        label: "Control Protocol",
        labelZh: "控制协议",
        value: "Standard DMX512 / RDM",
        valueZh: "标准 DMX512 / RDM 双向反馈",
      },
    ],
    features: [
      "Toughened tempered glass with anti-glare honeycomb louvers",
      "Marine-grade anodized aluminium withstands corrosive weather",
      "Dynamic color-changing and video pixel mapping capability",
    ],
    featuresZh: [
      "高透光钢化玻璃内嵌六边形蜂窝防眩光格栅，杜绝光污染",
      "航海级阳极氧化挤出铝型材，耐酸雨与紫外线风化",
      "支持 1670 万种丰富色彩调配及灯光联动动画呈现",
    ],
  },
  {
    id: "smart-rgb-neon-flex",
    name: "Smart RGBW Decorative Neon Flex & Ambient Accent Lighting",
    nameZh: "智能 RGBW 柔性硅胶霓虹灯带与节日氛围灯",
    category: "Decorative & Festive Lighting",
    categoryZh: "装饰与节日彩灯",
    categoryKey: "decorative",
    modes: ["buy"],
    image: "/images/station-hall-lighting.jpg",
    gallery: [
      "/images/station-hall-lighting.jpg",
      "/brands/thinda/airport.jpg",
    ],
    tagline: "Flexible 360° dotless silicone glow with app, music, and voice control",
    taglineZh: "360° 均匀面发光无光斑硅胶灯带，手机 App 声控律动",
    description:
      "Premium decorative lighting solutions for retail shopfronts, restaurants, night clubs, home theaters, and festive holiday installations. Features seamless dotless illumination and vibrant addressable chasing effects.",
    descriptionZh:
      "适用于酒吧夜场、高档餐厅、电竞空间、商业展厅及城市圣诞节日装扮的高端柔性霓虹灯，发光柔和连续无暗区。",
    buyPrice: "From $35",
    buyUnit: "per 10m waterproof roll",
    buyUnitZh: "每 10 米防水卷",
    specs: [
      {
        label: "LED Density",
        labelZh: "灯珠密度",
        value: "120 LEDs / meter",
        valueZh: "120 颗高亮贴片 / 米",
      },
      {
        label: "Ingress Rating",
        labelZh: "防护等级",
        value: "IP67 Food-grade Silicone",
        valueZh: "IP67 食品级环保实心硅胶",
      },
      {
        label: "Smart Control",
        labelZh: "智能生态",
        value: "Tuya / Smart Life / Alexa / Siri",
        valueZh: "涂鸦 Tuya / 智能生活 / Siri / 小爱",
      },
      {
        label: "Operating Voltage",
        labelZh: "安全电压",
        value: "24V Safe Low Voltage",
        valueZh: "24V 人体安全直流低压",
      },
    ],
    features: [
      "Cuttable every 50mm and bends freely into custom signage & shapes",
      "Audio-reactive music sync modes with built-in ambient microphone",
      "UV-resistant silicone will not yellow or crack over years of exposure",
    ],
    featuresZh: [
      "支持每 50mm 自由剪切，可随意弯折出艺术字牌、图案与波浪造型",
      "内置高灵敏声学拾音麦克风，光影跟随现场音乐节拍跃动",
      "进口耐候硅胶，长年暴露于户外不发黄、不变脆、不进水",
    ],
  },
  {
    id: "ambient-home-desk-lamp",
    name: "Minimalist Modern Smart Lamps & Artistic Interior Lighting",
    nameZh: "极简现代智能台灯、落地氛围灯与艺术装饰灯",
    category: "Home & Interior Lighting",
    categoryZh: "室内与家居灯具",
    categoryKey: "indoor-home",
    modes: ["buy"],
    image: "/images/indoor-lamps.jpg",
    gallery: [
      "/images/indoor-lamps.jpg",
    ],
    tagline: "Architectural corner ambient towers & luxury bedside statement lamps",
    taglineZh: "角落垂直氛围光塔与轻奢床头阅读台灯，冷暖无级调色调光",
    description:
      "Crafted lighting fixtures combining brushed metals, matte finishes, and warm natural Kelvin spectrums (2200K - 6500K) to transform living rooms, executive bedrooms, and reception lounges.",
    descriptionZh:
      "融合拉丝金属质感与健康护眼光学的高品位家居灯具，提供从 2200K 琥珀暖光到 6500K 晨光白色的多场景惬意体验。",
    buyPrice: "From $65",
    buyUnit: "per designer lamp",
    buyUnitZh: "盏 (原厂礼盒包装)",
    specs: [
      {
        label: "Color Temperature",
        labelZh: "色温调节",
        value: "2200K - 6500K CCT Tunable",
        valueZh: "2200K - 6500K 无级色温调节",
      },
      {
        label: "Color Rendering",
        labelZh: "显色指数",
        value: "CRI > 95 (Museum Clarity)",
        valueZh: "Ra > 95 (博物馆级显色)",
      },
      {
        label: "Finish",
        labelZh: "外观工艺",
        value: "Anodized Space Black & Brushed Gold",
        valueZh: "深空黑阳极氧化与拉丝雅金",
      },
      {
        label: "Controls",
        labelZh: "操作方式",
        value: "Touch Stepless Dimming + App",
        valueZh: "底座触控调光滑条 + 手机App",
      },
    ],
    features: [
      "Zero blue-light hazard certified eye-care illumination",
      "Wireless smartphone fast-charging Qi pad integrated in base",
      "Over 300 ambient mood lighting scenes pre-programmed",
    ],
    featuresZh: [
      "获权威蓝光RG0豁免级认证，无可视频闪，阅读工作不疲劳",
      "底座集成 15W Qi 协议手机无线快充面板",
      "内置日出唤醒、阅读模式、影院氛围等数百款情景模式",
    ],
  },
  {
    id: "commercial-downlight-track",
    name: "Architectural Magnetic Track Spotlights & Recessed Downlights",
    nameZh: "建筑级磁吸轨道射灯与深防眩嵌入式筒灯系统",
    category: "Home & Interior Lighting",
    categoryZh: "室内与家居灯具",
    categoryKey: "indoor-home",
    modes: ["buy"],
    image: "/images/pendant_lamps_pe.jpg",
    gallery: [
      "/images/pendant_lamps_pe.jpg",
      "/images/indoor-lamps.jpg",
    ],
    tagline: "Deep anti-glare UGR<16 with snap-in magnetic rail positioning",
    taglineZh: "见光不见灯深筒防眩（UGR<16），磁吸式轨道一秒随心卡扣",
    description:
      "Commercial-grade architectural downlights and magnetic track spotlights used in modern retail stores, art galleries, luxury villas, and bank headquarters. Lights can be repositioned with a single click.",
    descriptionZh:
      "现代豪宅、艺术画廊、品牌专卖店广泛应用的无主灯照明核心系统，灯具可在轨道上任意滑动增减与转角拼合。",
    buyPrice: "From $28",
    buyUnit: "per spotlight / downlight",
    buyUnitZh: "只 (含驱动套件)",
    specs: [
      {
        label: "Anti-Glare Rating",
        labelZh: "眩光指数",
        value: "UGR < 16 (Comfort Optics)",
        valueZh: "UGR < 16 (深杯舒适防眩)",
      },
      {
        label: "Color Accuracy",
        labelZh: "色彩还原",
        value: "Ra ≥ 97 / R9 > 90",
        valueZh: "Ra ≥ 97，R9 大于 90",
      },
      {
        label: "Beam Angle",
        labelZh: "光学角度",
        value: "15° / 24° / 36° Interchangeable",
        valueZh: "15° / 24° / 36° 可换透镜",
      },
      {
        label: "Dimming Support",
        labelZh: "调光支持",
        value: "DALI / 0-10V / TRIAC",
        valueZh: "DALI-2 / 0-10V / 可控硅",
      },
    ],
    features: [
      "Patented 48V safe magnetic click-and-slide rail system",
      "Die-cast aviation aluminium heat sink for 50,000-hour lifespan",
      "Honeycomb glare filters and frosted optical lenses",
    ],
    featuresZh: [
      "48V 人体触碰安全电压磁吸滑轨，通电状态下也可单手徒手移动灯具",
      "航空级压铸铝一体式厚重散热器，50,000 小时光衰小于 5%",
      "标配光学蜂窝防眩防刺眼黑光罩",
    ],
  },
  {
    id: "solar-lawn-bollard",
    name: "Solar Lawn & Landscape Pathway Bollard Fixtures",
    nameZh: "太阳能草坪灯、庭院步道柱头灯与景观地插灯",
    category: "Lawn & Landscape Lighting",
    categoryZh: "草坪与园林景观",
    categoryKey: "landscape",
    modes: ["buy"],
    image: "/images/lawn-lamps.jpg",
    gallery: [
      "/images/lawn-lamps.jpg",
      "/images/landscape-plaza.jpg",
    ],
    tagline: "Architectural 360° downward glare-free illumination for gardens & plazas",
    taglineZh: "360° 下向环形无眩光漫射，点亮度假酒店花园与步道",
    description:
      "Weatherproof outdoor pathway bollards designed to light up hotel resorts, golf clubs, private garden walkways, and commercial plazas. Powered by clean solar energy with zero utility grid dependence.",
    descriptionZh:
      "专为花园度假村、高尔夫球场及别墅步道设计的户外防水草坪灯，顶部隐藏式光伏充电，日间蓄电，入夜自动点亮。",
    buyPrice: "From $42",
    buyUnit: "per bollard unit",
    buyUnitZh: "套 (含地插预埋件)",
    badge: "Eco Landscape",
    badgeZh: "生态园林",
    specs: [
      {
        label: "Height",
        labelZh: "灯具高度",
        value: "60cm / 80cm / 100cm Options",
        valueZh: "60cm / 80cm / 100cm 可选",
      },
      {
        label: "Solar Battery",
        labelZh: "储能电池",
        value: "3.7V 4400mAh Li-ion",
        valueZh: "3.7V 4400mAh 锂电池",
      },
      {
        label: "Runtime",
        labelZh: "满电续航",
        value: "12-14 Hours per night",
        valueZh: "每夜 12 - 14 小时持续亮灯",
      },
      {
        label: "Waterproof",
        labelZh: "防水等级",
        value: "IP65 Weatherproof Sealed",
        valueZh: "IP65 户外级耐候密封",
      },
    ],
    features: [
      "Integrated monocrystalline top solar panel blends into lid",
      "Dark bronze or charcoal powder coating resists rust and UV",
      "Automatic dusk-to-dawn intelligent optical sensor switch",
    ],
    featuresZh: [
      "顶盖内嵌高转化率单晶硅光伏组件，浑然一体极简美学",
      "深古铜/磨砂黑防腐静电粉末涂层，抗草坪喷灌水汽侵蚀",
      "智能光敏控制：傍晚自动启闭，清晨自动熄灭充电",
    ],
  },
  {
    id: "solar-ev-charger",
    name: "Smart Solar Carport & Integrated PV-Storage-Charging System (PV-Storage-EV)",
    nameZh: "光储充一体化智慧光伏车棚与新能源充电站系统",
    category: "Solar & Energy Storage",
    categoryKey: "solar-storage",
    categoryZh: "太阳能与储能系统",
    modes: ["buy"],
    image: "/images/ev-chargers.jpg",
    gallery: [
      "/images/ev-chargers.jpg",
      "/images/solar-parking-canopy.jpg",
    ],
    tagline:
      "Integrated 30kW-110kW PV canopy, 100kW/197kWh to 250kW/522kWh BESS & smart fast EV chargers",
    taglineZh: "集光伏发电车棚、100kW/197kWh~250kW/522kWh 储能柜、快充桩与 EMS 能量管理于一体",
    description:
      "Turnkey integrated PV-storage-charging solution developed by Hubei Top Electric Power, as benchmarked in the Wuhan Industrial Park Demonstration Project (30kW PV + 100kW/197kWh BESS) and Anhui Wuhu V2G Station (250kW/522kWh BESS). Integrates a weather-protective solar parking canopy, high-rate DC and AC EV charging piles, outdoor liquid-cooled battery storage, and an intelligent energy management system (EMS). Features solar divert, dynamic load balancing, peak shaving, and vehicle-to-grid (V2G) interaction, shielding main grid transformers from fast-charging surges.",
    descriptionZh:
      "拓普电力官方研发制造的光储充一体化综合能源解决方案，已成功应用于武汉工业园示范项目（30kW光伏+100kW/197kWh储能）及安徽芜湖车网互动（V2G）示范充换电站（250kW/522kWh储能）。系统由高强度结构光伏遮阳车棚、交直流快充桩、户外一体化储能柜与 EMS 能量管理平台四大部分深度融合而成。支持光伏直充、动态防过载负载均衡、峰谷套利削峰填谷及 V2G 双向车网互动，彻底解决快速充电引发的变压器容量不足难题。",
    buyPrice: "Custom Turnkey Quote",
    buyUnit: "station package (EPC delivery)",
    buyUnitZh: "整站系统 (交钥匙EPC工程总包)",
    badge: "V2G Smart Station",
    badgeZh: "车网互动示范",
    specs: [
      {
        label: "PV Canopy Power",
        labelZh: "车棚光伏容量",
        value: "30kW to 110kW Custom Solar Canopy",
        valueZh: "30kW 至 110kW 定制光伏遮阳车棚",
      },
      {
        label: "Storage Pairing",
        labelZh: "储能系统配套",
        value: "100kW/197kWh to 250kW/522kWh Liquid BESS",
        valueZh: "100kW/197kWh 至 250kW/522kWh 储能",
      },
      {
        label: "EV Fast Chargers",
        labelZh: "充电桩功率",
        value: "60kW - 240kW Dual-Gun DC Fast Chargers",
        valueZh: "60kW - 240kW 双枪直流大功率快充桩",
      },
      {
        label: "Grid Protection",
        labelZh: "电网过载保护",
        value: "Dynamic Load Balancing & Peak Shaving EMS",
        valueZh: "动态防过载负载均衡与变压器防跳闸EMS",
      },
      {
        label: "V2G Capability",
        labelZh: "车网互动",
        value: "Two-Way Vehicle-to-Grid Interaction Ready",
        valueZh: "支持 V2G 双向车网互动智能充放",
      },
      {
        label: "Cloud Platform",
        labelZh: "云端运营",
        value: "Integrated Billing, RFID & Mobile App Payment",
        valueZh: "集成商业结算平台、RFID刷卡与移动支付",
      },
    ],
    features: [
      "Solar divert mode powers vehicles directly from 100% clean solar energy during daytime",
      "Dynamic load balancing prevents municipal main transformer trips during simultaneous charging",
      "Peak shaving releases low-cost stored off-peak energy during expensive daytime tariff hours",
      "Full OCPP 1.6J/2.0 protocol support for public commercial billing and fleet access management",
    ],
    featuresZh: [
      "光伏绿色优先模式：日间直接将车棚光伏所发清洁电量注入新能源汽车动力电池",
      "智能动态负载均衡技术，多车同时大功率超快充时主动调节功率，确保主变压器永不超载",
      "峰谷电价套利：夜间低谷电价蓄电，日间高峰电价释放，大幅降低车队及电站综合用电成本",
      "全面支持 OCPP 1.6J/2.0 国际云端协议，支持商业扫码计费结算与车队刷卡鉴权",
    ],
  },
  {
    id: "portable-power-station-es200",
    name: "Portable Power Station ES200-1008W (1008Wh / 2000W Peak / LiFePO4)",
    nameZh: "便携式户外应急储能电站 ES200-1008W (1008Wh / 2000W 峰值 / 磷酸铁锂)",
    category: "Solar & Energy Storage",
    categoryKey: "solar-storage",
    categoryZh: "太阳能与储能系统",
    modes: ["buy"],
    image: "/images/solar-home-diagram.jpg",
    gallery: [
      "/images/solar-home-diagram.jpg",
    ],
    tagline:
      "1008Wh LiFePO4, 2-hr fast charging, 100W PD USB-C, 20W wireless & UV mosquito-repellent lamp",
    taglineZh: "1008Wh 磷酸铁锂大容量，2小时极速市电充满，100W PD快充，20W无线充与紫外驱蚊灯",
    description:
      "High-performance portable energy storage station manufactured by Hubei Top Electric Power. Features a 1008Wh LiFePO4 battery pack (≥3,000 cycles) and a bidirectional pure sine wave inverter delivering up to 2000W peak AC output. Supports 600W AC fast charging (0-100% in ~2 hours) alongside 12–26V MPPT solar charging. Equipped with 3× USB, 3× USB-C (including 100W PD), 20W wireless phone charging, 12V DC ports, SOS emergency illumination, and a unique 5W UV mosquito-repellent lamp. Weighs only 9.5 kg.",
    descriptionZh:
      "拓普电力官方研制的高性能便携式多功能应急储能电站，内置 1008Wh 长寿命磷酸铁锂电芯（≥3000次深度循环）与双向纯正弦波逆变器，最大峰值输出达 2000W。支持 600W 市电双向闪充（约2小时充满），同时支持 12–26V MPPT 太阳能折叠板充电。配备 3× USB、3× USB-C（含100W笔记本极速快充）、20W 手机无线充电面板、12V DC 输出、三档 SOS 应急照明灯及特有的 5W 紫外线驱蚊灯。整机仅重 9.5 公斤。",
    buyPrice: "From $680",
    buyUnit: "unit (complete portable kit)",
    buyUnitZh: "台 (含充电线与原装配件)",
    badge: "New Arrival",
    badgeZh: "新品上市",
    specs: [
      {
        label: "Battery Capacity",
        labelZh: "电池容量",
        value: "1,008 Wh (LiFePO4, ≥3,000 cycles)",
        valueZh: "1,008 Wh (磷酸铁锂，≥3000次循环)",
      },
      {
        label: "Inverter Output",
        labelZh: "逆变输出",
        value: "220VAC Pure Sine Wave (2000W Max Peak)",
        valueZh: "220VAC 纯正弦波 (最大峰值 2000W)",
      },
      {
        label: "AC Fast Charging",
        labelZh: "双向闪充",
        value: "~2 Hours Full Charge (600W Input)",
        valueZh: "约 2 小时充满 (600W 双向闪充)",
      },
      {
        label: "Solar MPPT Input",
        labelZh: "光伏输入",
        value: "12V – 26V Solar PV Supported",
        valueZh: "12V – 26V 宽幅光伏充电",
      },
      {
        label: "High-Speed Ports",
        labelZh: "快充接口",
        value: "USB-C 100W PD (20V-5A) + 20W Wireless Pad",
        valueZh: "Type-C 100W PD + 20W 手机无线充电",
      },
      {
        label: "Special Features",
        labelZh: "特色功能",
        value: "5W UV Mosquito-Repellent Lamp + SOS Light",
        valueZh: "5W 紫外线物理驱蚊灯 + 三档SOS报警灯",
      },
      {
        label: "Dimensions & Weight",
        labelZh: "尺寸重量",
        value: "320 × 220 × 200 mm | 9.5 kg",
        valueZh: "320 × 220 × 200 毫米 | 9.5 公斤",
      },
    ],
    features: [
      "Dual bi-directional fast charging charges the station to 100% in ~2 hours from AC wall outlet",
      "Multi-port capability powers up to 10 devices simultaneously including laptops, starlink & tools",
      "Built-in 5W ultraviolet mosquito-repellent lamp and multi-mode SOS strobe for field camping",
      "Compact 9.5kg rugged casing with ergonomic handle for safari expeditions and off-grid work",
    ],
    featuresZh: [
      "双向市电直充技术，无需笨重适配器，仅需约 2 小时即可满电待命",
      "多达 10 路输出接口，同时为无人机、卫星星链、笔记本电脑、摄影灯及小型电器供电",
      "配备专属 5W 紫外线驱蚊功能与三档多模式 SOS 救援爆闪灯，特别适合非洲野外环境",
      "仅重 9.5kg 的高强度便携提手设计，是野生动物巡护、野外考察、医疗移动及露营神器",
    ],
  },
  {
    id: "industrial-liquid-cooled-bess-215kwh",
    name: "Commercial & Industrial Liquid-Cooled All-in-One Energy Storage Cabinet (ES-A215kWh / 100kW)",
    nameZh: "工商业户外液冷一体化储能柜 (ES-A215kWh / 100kW)",
    category: "Solar & Energy Storage",
    categoryKey: "solar-storage",
    categoryZh: "太阳能与储能系统",
    modes: ["buy"],
    image: "/images/battery-storage.jpg",
    gallery: [
      "/images/battery-storage.jpg",
    ],
    tagline:
      "215.04kWh capacity, 100kW output, 1.35m² ultra-low footprint with precision liquid cooling",
    taglineZh: "215.04kWh 额定容量，100kW 额定功率，仅需 1.35m² 占地，精密液冷温差≤2°C",
    description:
      "Next-generation outdoor all-in-one commercial and industrial energy storage cabinet developed by Hubei Top Electric Power. Features 215.04 kWh nominal capacity (280Ah LiFePO4 cells) and 100 kW rated power output in an ultra-compact footprint of just 1.35 m² (1000 × 1300 × 2350 mm, 2.6 t). Integrates PV, battery storage, PCS, AC/DC distribution, and lightweight EMS into an IP54 weatherproof outdoor enclosure. Efficient liquid-cooling keeps cell temperature variation ≤2°C, extending battery life by 12% and reducing auxiliary power consumption by 20%. Optional MPPT and STS provide second-level/microsecond seamless power switchover.",
    descriptionZh:
      "拓普电力官方研发制造的新一代工商业户外一体化液冷储能柜，额定容量 215.04 kWh（采用 280Ah 磷酸铁锂电芯），额定输出功率 100 kW，占地面积仅为极致的 1.35 平方米（1000 × 1300 × 2350 mm，重 2.6 吨）。采用 IP54 户外防护机柜，一体化高度集成光伏、储能电池 PACK、PCS 变流器、交直流配电及轻量化 EMS 能量管理系统。高效液冷系统将电芯温差严格控制在 2°C 以内，延长电池寿命 12% 并降低 20% 能耗。可选配 MPPT 与 STS 静态切换开关，实现微秒级断电无感保电。",
    buyPrice: "From $38,500",
    buyUnit: "cabinet system (turnkey EPC ready)",
    buyUnitZh: "套 (交钥匙EPC整机)",
    badge: "Top Commercial",
    badgeZh: "工商业旗舰",
    specs: [
      {
        label: "Rated Storage Capacity",
        labelZh: "额定储能容量",
        value: "215.04 kWh (280Ah LFP Cells)",
        valueZh: "215.04 kWh (280Ah 磷酸铁锂电芯)",
      },
      {
        label: "Rated Output Power",
        labelZh: "额定输出功率",
        value: "100 kW (0.5P Charge/Discharge Rate)",
        valueZh: "100 kW (0.5P 充放电倍率)",
      },
      {
        label: "Thermal Management",
        labelZh: "温控系统",
        value: "Precision Liquid Cooling (Temp Spread ≤2°C)",
        valueZh: "高效精密工业液冷 (系统温差≤2°C)",
      },
      {
        label: "Cabinet Footprint",
        labelZh: "占地面积",
        value: "Ultra-Compact 1.35 m² (1000×1300×2350mm)",
        valueZh: "极致紧凑 1.35 平米 (1000×1300×2350mm)",
      },
      {
        label: "Enclosure Rating",
        labelZh: "外壳防护",
        value: "IP54 Outdoor Weatherproof (C5 Anti-Corrosion)",
        valueZh: "IP54 户外防尘防水 (C5防腐蚀涂层)",
      },
      {
        label: "System Lifespan",
        labelZh: "设计寿命",
        value: "≥ 6,000 Cycles @ 80% DOD (12+ Year Design)",
        valueZh: "≥ 6,000 次深循环 (设计寿命12年以上)",
      },
      {
        label: "Total Weight",
        labelZh: "整机重量",
        value: "2.6 tonnes (includes integrated lifting rings)",
        valueZh: "2.6 吨 (标配重型顶部吊装环)",
      },
      {
        label: "Operating Temp",
        labelZh: "工作温度",
        value: "-20°C ~ 55°C Wide-Temperature Range",
        valueZh: "-20°C ~ 55°C 全气候宽温区运行",
      },
    ],
    features: [
      "All-in-one integration of 280Ah battery packs, 100kW PCS, and intelligent EMS in one single cabinet",
      "Precision forced liquid cooling reduces system auxiliary power consumption by 20% and prolongs cell life",
      "Multi-unit parallel connection allows flexible megawatt-hour expansion for factories and resorts",
      "Factory pre-assembled and fully tested for rapid on-site crane placement and 1-day commissioning",
    ],
    featuresZh: [
      "单柜高度集成 280Ah 电池包、100kW PCS 变流器与智能 EMS，实现真正的户外一体化即装即用",
      "工业级强制循环液冷散热，能耗降低 20%，电池使用寿命延长 12%，温差控制在 2°C 以内",
      "支持多柜灵活并联扩展至兆瓦时（MWh）级别，满足工厂、五星级酒店、大型农场与微电网需求",
      "出厂前完成全套系统组装与耐压测试，现场吊装后接线即可投入商业运营",
    ],
  },
  {
    id: "utility-scale-container-bess-3727kwh",
    name: "Utility-Scale 1500V Liquid-Cooled Containerized Energy Storage System (3.72MWh - 5.01MWh)",
    nameZh: "1500V 电网级大型液冷集装箱式储能系统 (3.72MWh - 5.01MWh)",
    category: "Solar & Energy Storage",
    categoryKey: "solar-storage",
    categoryZh: "太阳能与储能系统",
    modes: ["buy"],
    image: "/images/battery-storage.jpg",
    gallery: [
      "/images/battery-storage.jpg",
    ],
    tagline:
      "1500V high-voltage DC system, 3727kWh in 20ft container, 3-tier fire safety & 12+ yr lifespan",
    taglineZh: "1500V 高压直流架构，20尺标箱容纳 3727kWh，三级消防安全管理，12年以上寿命",
    description:
      "Utility-grade 1500V high-voltage liquid-cooled containerized energy storage system engineered by Hubei Top Electric Power. Available in 3,727 kWh (3.727 MWh, 20-ft standard container, 35 tonnes) and 5,015 kWh (5.015 MWh, 40-ft container, 55 tonnes) configurations. Built with 280Ah/314Ah premium LiFePO4 cells, a high-voltage 1331.2V DC bus (1P416S cluster), forced liquid cooling maintaining cell delta-T ≤2°C, and three-tier fire-safety management with integrated perfluorohexanone extinguishers. Delivers robust grid frequency regulation, renewable energy smoothing, and peak shaving for national utility networks and mega solar parks across Africa.",
    descriptionZh:
      "拓普电力官方研发制造的 1500V 高压直流电网级集装箱储能系统，标配 3,727 kWh（3.727兆瓦时，标准 20 尺集装箱，整机 35 吨）与 5,015 kWh（5.015兆瓦时，标准 40 尺集装箱，整机 55 吨）两种工业配置。采用 280Ah/314Ah 顶级磷酸铁锂电芯，1331.2V 电池簇架构（1P416S），强制循环液冷将电芯温差控制在 ≤2°C。具备三级主动消防安全管理系统与 PACK 级无压全氟己酮自动灭火装置，80% DOD 循环次数 ≥6000 次，使用寿命超过 12 年。专门服务于国家电网调频、大型光伏电站消纳与大型矿业园区。",
    buyPrice: "Custom Project Quote",
    buyUnit: "turnkey MWh container system",
    buyUnitZh: "兆瓦时系统 (交钥匙工程总包)",
    badge: "Grid Scale",
    badgeZh: "电网级大型系统",
    specs: [
      {
        label: "Storage Capacity",
        labelZh: "系统额定容量",
        value: "3,727 kWh (20-ft Container) / 5,015 kWh (40-ft)",
        valueZh: "3,727 kWh (20尺) / 5,015 kWh (40尺)",
      },
      {
        label: "DC System Voltage",
        labelZh: "直流系统电压",
        value: "1500V DC Architecture (1331.2V Rated)",
        valueZh: "1500V 高压架构 (额定电压 1331.2V)",
      },
      {
        label: "Battery Cell Type",
        labelZh: "电芯规格",
        value: "LFP 280Ah / 314Ah Prismatic Cells",
        valueZh: "LFP 280Ah / 314Ah 顶级方形铝壳电芯",
      },
      {
        label: "Fire Safety Design",
        labelZh: "消防安全",
        value: "Three-Tier Management with Perfluorohexanone",
        valueZh: "三级安全管理与 PACK 级全氟己酮自动灭火",
      },
      {
        label: "Cooling System",
        labelZh: "冷却技术",
        value: "Forced Liquid Cooling (Cell Delta-T ≤ 2°C)",
        valueZh: "高效工业级液冷散热 (电芯温差 ≤ 2°C)",
      },
      {
        label: "Dimensions",
        labelZh: "集装箱尺寸",
        value: "6058 × 2438 × 2896 mm (Standard 20-ft ISO)",
        valueZh: "6058 × 2438 × 2896 毫米 (标准20尺)",
      },
      {
        label: "Total Weight",
        labelZh: "整机总重",
        value: "35 tonnes (20-ft) / 55 tonnes (40-ft)",
        valueZh: "35 吨 (20尺) / 55 吨 (40尺)",
      },
      {
        label: "Operating Cycles",
        labelZh: "深循环寿命",
        value: "≥ 6,000 Cycles @ 80% DOD (> 12 Years Life)",
        valueZh: "≥ 6,000 次 (80% DOD，寿命12年以上)",
      },
    ],
    features: [
      "1500V high-voltage liquid-cooled architecture reduces cable losses and raises system efficiency by 20%",
      "Three-tier fire prevention system with cell-level thermal isolation and automated clean-agent extinguishing",
      "Standard ISO shipping container format allows effortless maritime shipping and quick site landing",
      "Pre-installed and factory-commissioned with State Grid certified telemetry for plug-and-play grid tie-in",
    ],
    featuresZh: [
      "1500V 高压液冷技术显著降低电缆传输损耗，系统整体运行能耗降低 20%",
      "行业领先的三级消防安全系统，隔绝电芯热失控，遇险自动释放全氟己酮洁净灭火介质",
      "标准 ISO 海运集装箱结构，海运直达东非蒙巴萨/达累斯萨拉姆港口并快速陆运到达各项目现场",
      "出厂前完成工厂全预装与并网老化测试，通过国家电网准入检测，满足极高电网安全标准",
    ],
  },
  {
    id: "transformer-feeder-storage-125kw",
    name: "Transformer-Area & Feeder-Level Smart Power Quality Energy Storage System (125kW / 261kWh)",
    nameZh: "台区智能电能质量与低电压治理储能系统 (TP-125kW / 261kWh)",
    category: "Solar & Energy Storage",
    categoryKey: "solar-storage",
    categoryZh: "太阳能与储能系统",
    modes: ["buy"],
    image: "/images/smart-city-diagram.jpg",
    gallery: [
      "/images/smart-city-diagram.jpg",
    ],
    tagline:
      "Solves rural & edge-of-grid low voltage (140V → 230V), 3-phase imbalance & transformer overload",
    taglineZh: "治理农村与线路末端低电压（140V 提升至 230V），抑制三相不平衡与变压器过载",
    description:
      "Specialized liquid-cooled transformer-area (distribution feeder) energy storage system manufactured by Hubei Top Electric Power and deployed in State Grid demonstration projects in Suizhou and Huanggang. Rated at 125 kW output and 261 kWh capacity (using 314Ah LiFePO4 cells, ≥6000 cycles). Connected at distribution transformer areas and line ends, it dynamically balances three-phase loads, compensates reactive power, and elevates depressed end-of-line voltages from 120V–140V back to a stable 220V–230V, eliminating transformer overload and loop-closing disruptions. Features <50 ms charge/discharge switching time and seamless grid-tied/off-grid mode transfer.",
    descriptionZh:
      "拓普电力官方专为解决配电台区与供电线路末端电能质量痛点而研发制造的智能液冷储能系统，已在国家电网随州、黄冈、重庆等多地标杆示范工程中广泛落地应用。额定输出功率 125 kW，总容量 261 kWh（采用 314Ah 磷酸铁锂电芯，循环寿命 ≥6000 次）。直接接入 0.4kV 低压配电网，通过智能边缘 EMS 算法动态消除三相负荷不平衡、提供无功补偿，并自动将末端低至 120V–140V 的重度低电压稳定提升至 220V–230V 标准电压区间。充放电切换时间小于 50 毫秒，支持并网、离网与无感自动切换。",
    buyPrice: "From $46,000",
    buyUnit: "cabinet unit (turnkey package)",
    buyUnitZh: "套 (含智能控保与配电)",
    badge: "Grid Support",
    badgeZh: "配网治理神器",
    specs: [
      {
        label: "Rated Output Power",
        labelZh: "额定输出功率",
        value: "125 kW (0.4 kV, 3-Phase 4-Wire)",
        valueZh: "125 kW (0.4 kV, 三相四线)",
      },
      {
        label: "Total Energy Capacity",
        labelZh: "系统总储能量",
        value: "261 kWh (Single-Cell 314Ah LiFePO4)",
        valueZh: "261 kWh (单体 314Ah 磷酸铁锂)",
      },
      {
        label: "Voltage Regulation",
        labelZh: "低电压治理",
        value: "Compensates 120–140V low voltage to 220–231V",
        valueZh: "将 120~140V 低电压提升稳定至 220~231V",
      },
      {
        label: "Switching Speed",
        labelZh: "切换速度",
        value: "< 50 ms Charge/Discharge Transfer Time",
        valueZh: "< 50 毫秒充放电极速切换",
      },
      {
        label: "System Conversion",
        labelZh: "转换效率",
        value: "≥ 90% Overall System Conversion Efficiency",
        valueZh: "≥ 90% 综合系统转换效率",
      },
      {
        label: "Operating Modes",
        labelZh: "工作模式",
        value: "Grid-tied, Off-grid & Seamless Auto-Switching",
        valueZh: "并网、离网与并离网无缝切换",
      },
      {
        label: "Cell Cycle Life",
        labelZh: "深循环寿命",
        value: "≥ 6,000 Cycles @ 80% DOD (> 8 Years)",
        valueZh: "≥ 6,000 次深循环 (日历寿命 > 8年)",
      },
      {
        label: "AC Overload Capacity",
        labelZh: "过载能力",
        value: "110% Continuous Operation Capability",
        valueZh: "110% 额定连续过载运行能力",
      },
    ],
    features: [
      "Eliminates rural and industrial end-of-line voltage drops, restoring steady 220V–230V supply to end-users",
      "Dynamic reactive-power compensation and three-phase imbalance mitigation without requiring separate SVGs",
      "Microsecond fast-acting response serves as emergency disaster-recovery power supply for critical loads",
      "Field-proven in multiple State Grid projects to completely eliminate transformer heavy-overload risks",
    ],
    featuresZh: [
      "根治偏远农网、工业园末端电压暴跌难题，实测将 120~140V 严重低电压抬升并稳定在 229~231V",
      "实时动态三相不平衡治理与双向无功补偿，无需额外采购昂贵的静止无功发生器（SVG）",
      "<50ms 极速响应，在主电网发生故障断电时为关键负荷提供高可靠性应急保电与灾备能力",
      "已在湖北随州、黄冈、重庆电力等国家电网标杆项目中取得显著治理效果，杜绝变压器烧毁风险",
    ],
  },
  {
    id: "ev-tricycle-battery-pack",
    name: "Heavy-Duty LiFePO4 Battery Pack for Electric Tricycles & Light EVs (6.1kWh - 8.8kWh)",
    nameZh: "纯电动三轮车与轻型新能源商用车高性能动力锂电池包 (6.1kWh - 8.8kWh)",
    category: "Solar & Energy Storage",
    categoryKey: "solar-storage",
    categoryZh: "太阳能与储能系统",
    modes: ["buy"],
    image: "/images/ebike-charging.jpg",
    gallery: [
      "/images/ebike-charging.jpg",
    ],
    tagline: "51.2V / 60.8V / 73.6V, 4000+ deep cycles, Bluetooth & Wi-Fi BMS with 60A fast charge",
    taglineZh: "51.2V / 60.8V / 73.6V 额定电压，4000次以上深循环，蓝牙/WiFi 智能 BMS 搭配 60A 快充",
    description:
      "High-rate commercial LiFePO4 traction battery pack developed by Hubei Top Electric Power for heavy-duty electric cargo tricycles, urban delivery vehicles, and light electric mobility fleets. Available in three standard ratings: ES48-6144Wh (51.2V, 6.14 kWh, 45 kg), ES60-7296Wh (60.8V, 7.30 kWh, 50 kg), and ES72-8832Wh (73.6V, 8.83 kWh, 60 kg). Features integrated hardware short-circuit, over-current, and temperature protection, active cell balancing, and built-in Bluetooth/Wi-Fi telemetry for mobile phone diagnostics. Delivers over 4,000 cycles at 80% DOD, lasting over 5 times longer than legacy lead-acid batteries.",
    descriptionZh:
      "拓普电力官方研发制造的高倍率重载商用动力磷酸铁锂电池包，专为电动重载货运三轮车、同城物流配送车及轻型商用新能源车辆量身定制。提供三种标准规格：ES48-6144Wh（51.2V，6.14 kWh，重 45kg）、ES60-7296Wh（60.8V，7.30 kWh，重 50kg）与 ES72-8832Wh（73.6V，8.83 kWh，重 60kg）。内置短路保护、过流保护、过温保护与电芯自动均衡机制，并搭载蓝牙与 Wi-Fi 芯片，可通过手机 App 实时查看电量及健康状态。80% DOD 下深循环寿命超过 4,000 次，寿命为传统铅酸动力电池的 5 倍以上。",
    buyPrice: "From $890",
    buyUnit: "battery pack unit",
    buyUnitZh: "组 (含BMS与通讯配件)",
    badge: "Fleet Grade",
    badgeZh: "重载商用",
    specs: [
      {
        label: "Voltage & Energy (ES48)",
        labelZh: "48V系统规格",
        value: "51.2V / 6,144 Wh (45 kg, 60A max charge)",
        valueZh: "51.2V / 6,144 Wh (45公斤，60A最大充电)",
      },
      {
        label: "Voltage & Energy (ES60)",
        labelZh: "60V系统规格",
        value: "60.8V / 7,296 Wh (50 kg, 60A max charge)",
        valueZh: "60.8V / 7,296 Wh (50公斤，60A最大充电)",
      },
      {
        label: "Voltage & Energy (ES72)",
        labelZh: "72V系统规格",
        value: "73.6V / 8,832 Wh (60 kg, 60A max charge)",
        valueZh: "73.6V / 8,832 Wh (60公斤，60A最大充电)",
      },
      {
        label: "Cycle Lifespan",
        labelZh: "深循环寿命",
        value: "> 4,000 Deep Cycles @ 80% DOD",
        valueZh: "> 4,000 次深循环 (80%放电深度)",
      },
      {
        label: "Smart Telemetry",
        labelZh: "智能通讯",
        value: "Integrated Bluetooth & Wi-Fi Module",
        valueZh: "内置蓝牙与 Wi-Fi 手机无线直连模块",
      },
      {
        label: "Hardware Protection",
        labelZh: "硬件级防护",
        value: "Short-circuit, Over-current & Cell Balancing",
        valueZh: "硬件级防短路、防过流与自动电芯主动均衡",
      },
      {
        label: "Operating Temperature",
        labelZh: "工作温度",
        value: "-20°C ~ 60°C (Storage: -10°C ~ 50°C)",
        valueZh: "-20°C ~ 60°C (存储: -10°C ~ 50°C)",
      },
      {
        label: "Charging Capability",
        labelZh: "快充能力",
        value: "60A High-Current Fast Charging Supported",
        valueZh: "支持 60A 大电流快速充电",
      },
    ],
    features: [
      "Replaces lead-acid batteries directly with 5x longer life and 70% weight reduction for extended vehicle range",
      "Bluetooth and Wi-Fi connectivity allows drivers and fleet managers to monitor voltage and state-of-charge",
      "Heavy-duty shockproof and waterproof steel enclosure withstands rugged African dirt roads and heavy potholes",
      "High continuous discharge current delivers robust hill-climbing torque for fully loaded cargo tricycles",
    ],
    featuresZh: [
      "无缝替换传统铅酸电池，寿命提升 5 倍以上，自重减轻 70%，大幅提升车辆单次满电续航里程",
      "蓝牙与 Wi-Fi 无线连接，驾驶员与车队管理人员随时在手机 App 上掌握电量与每串电芯健康度",
      "重型抗震与全密封防水钢质外壳，轻松应对东非泥泞土路、高温湿热与恶劣颠簸路况",
      "高倍率强劲持续放电能力，为满载爬坡、重货起步提供澎湃瞬时扭矩与动力支撑",
    ],
  },
  {
    id: "bathroom-25t-smart-mirror-cabinet",
    name: "25T Series Smart Mirror Cabinet with Anti-Fog LED (25T-60 / 70 / 80)",
    nameZh: "25T 系列子午灰智能防雾LED镜柜组合 (25T-60 / 70 / 80)",
    category: "Bathroom & Sanitary Ware",
    categoryKey: "bathroom-home",
    categoryZh: "卫浴家居与岩板定制",
    modes: ["buy"],
    image: "/products/hengzhun/25t.jpg",
    gallery: [
      "/products/hengzhun/25t.jpg",
      "/products/hengzhun/25t-2.jpg",
    ],
    tagline: "Meridian Grey finish, 25T-60, 25T-70, 25T-80 smart touch mirror cabinet",
    taglineZh: "子午灰奢雅质感，25T-60、25T-70、25T-80 智能触控大容量收纳",
    description:
      "Engineered luxury smart mirror cabinet in Meridian Grey (子午灰 finish). Available in three standard widths: 25T-60 (60 cm), 25T-70 (70 cm), and 25T-80 (80 cm). Features full-coverage electrical PET heating film for instantaneous steam defogging, touch-sensitive surround 3-color LED beauty lighting, layered internal cosmetic partitions, and silent hydraulic soft-close damping hinges.",
    descriptionZh:
      "精工级子午灰高端智能浴室镜柜，涵盖 25T-60 (60公分宽)、25T-70 (70公分宽)、25T-80 (80公分宽) 三种热销规格。配备高功率 PET 电加热微晶防雾膜，沐浴后触控一键即刻除雾；环形护肤美妆三色 LED 补光带，内部分区分类收纳美妆护肤品，DTC 阻尼静音液压缓冲门铰。",
    buyPrice: "Factory Direct",
    buyUnit: "bespoke unit",
    buyUnitZh: "台 (原厂直供)",
    badge: "Smart Defog",
    badgeZh: "智能防雾",
    specs: [
      {
        label: "Finish & Color",
        labelZh: "柜体外观颜色",
        value: "Meridian Grey Matte Fluorocarbon Finish",
        valueZh: "子午灰哑光氟碳防水烤漆",
      },
      {
        label: "Model Sizes",
        labelZh: "型号尺寸",
        value: "25T-60 (60cm) | 25T-70 (70cm) | 25T-80 (80cm)",
        valueZh: "25T-60 (60公分) | 25T-70 (70公分) | 25T-80 (80公分)",
      },
      {
        label: "Anti-Fog Heating",
        labelZh: "除雾科技",
        value: "Integrated PET Low-Voltage Uniform Heating Defogger",
        valueZh: "内置高分子 PET 低压均匀发热快速除雾膜",
      },
      {
        label: "Smart Lighting",
        labelZh: "智能灯光",
        value: "Touch Capacitive 3-Tone LED (3000K/4500K/6000K)",
        valueZh: "智能电容触控三色 LED 环绕补光灯带",
      },
      {
        label: "Waterproofing",
        labelZh: "防水防潮",
        value: "IP44 Moisture Resistant Solid Core Substrate",
        valueZh: "IP44 卫浴级防水防潮多层实木/铝合金基材",
      },
    ],
    features: [
      "Instantaneous thermal defogging keeps mirror crystal clear even after hot steamy showers",
      "Hidden multi-tier cosmetic compartments with internal socket for shaver or hair dryer",
      "German-engineered soft-close hinges tested for over 100,000 opening/closing cycles",
      "Visit our physical showroom to experience these solutions live",
    ],
    featuresZh: [
      "高温热水淋浴后一键电热除雾，镜面瞬间清澈明亮，化妆梳洗更从容",
      "科学暗藏式多层储物格，内置防水插座方便剃须刀与吹风机随取随充",
      "精配高强度静音缓冲铰链，经十万次开合耐疲劳测试久用不下垂",
      "欢迎亲临我们的实体展厅，现场体验全套高品质工程解决方案",
    ],
  },
  {
    id: "bathroom-wsj2501-vanity",
    name: "WSJ2501 Series American Walnut & Snowflake Grey Bathroom Vanity (60–120cm)",
    nameZh: "WSJ2501 系列胡桃木/雪花灰高端岩板浴室柜 (60–120cm)",
    category: "Bathroom & Sanitary Ware",
    categoryKey: "bathroom-home",
    categoryZh: "卫浴家居与岩板定制",
    modes: ["buy"],
    image: "/products/hengzhun/wsj2501.jpg",
    gallery: [
      "/products/hengzhun/wsj2501.jpg",
      "/products/hengzhun/wsj2501-2.jpg",
      "/products/hengzhun/wsj2501-3.jpg",
    ],
    tagline: "60–120 cm sizes, ordinary mirror cabinet and smart defogging LED mirror options",
    taglineZh: "60–120cm 规格齐全，提供普通镜柜款与智能触控防雾 LED 镜柜款",
    description:
      "Premier modern vanity series crafted in American Walnut grain paired with Snowflake Grey (胡桃木 / 雪花灰) sintered stone rock slab countertop. Available in 60 cm, 70 cm, 80 cm, 90 cm, 100 cm, and 120 cm configurations. Incorporates deep under-mount ceramic washbasin, scratch-resistant rock slab counter, and silent push-to-open drawer glides.",
    descriptionZh:
      "WSJ2501 系列北美黑胡桃木纹与雪花灰高硬度岩板台面浴室柜。提供 60cm、70cm、80cm、90cm、100cm、120cm 六大标准尺寸。配备一体成型高温微晶陶瓷盆、耐刮耐高温雪花灰天然质感岩板与大容量全拉式静音抽屉。",
    buyPrice: "Factory Direct",
    buyUnit: "vanity set (60–120cm options)",
    buyUnitZh: "套 (60–120cm 规格可选)",
    badge: "Top Value",
    badgeZh: "爆款性价比",
    specs: [
      {
        label: "Finish Combo",
        labelZh: "主色与材质",
        value: "American Walnut Timber Grain + Snowflake Grey Rock Slab (胡桃木/雪花灰)",
        valueZh: "北美胡桃木纹理 + 雪花灰高定岩板台面",
      },
      {
        label: "Available Widths",
        labelZh: "可选尺寸宽度",
        value: "60cm, 70cm, 80cm, 90cm, 100cm, 120cm",
        valueZh: "60公分、70公分、80公分、90公分、100公分、120公分",
      },
      {
        label: "Configurations",
        labelZh: "配置选项",
        value: "Ordinary Mirror Cabinet | Smart Anti-Fog LED Mirror",
        valueZh: "普通镜柜款 | 智能防雾镜款",
      },
      {
        label: "Countertop Hardness",
        labelZh: "岩板硬度与抗污",
        value: "Mohs Hardness 6-7 Sintered Stone (Zero Absorption Rate)",
        valueZh: "莫氏 6-7 级高致密岩板，零吸水率抗污防渗",
      },
      {
        label: "Basin Integration",
        labelZh: "台盆工艺",
        value: "Seamless Glazed Undermount Ceramic Basin (No Water Splash)",
        valueZh: "高温煅烧一体化台下盆，大斜坡导流不溅水",
      },
    ],
    features: [
      "Natural warm walnut wood texture bringing soothing organic warmth to luxury bathrooms",
      "Stain-resistant sintered stone easily wipes clean of hair dye, cosmetics, and water stains",
      "Custom options for single or double sinks on 120cm master bathroom layouts",
      "Visit our physical showroom to experience these solutions live",
    ],
    featuresZh: [
      "天然胡桃木温润质感，为卫浴空间带来高级质朴的自然意趣与奢华格调",
      "高密度雪花灰岩板耐高温耐刮花，染发剂、化妆品及水垢一擦即净",
      "120cm 大尺寸支持按需定制单盆或双盆双人洗漱位布局",
      "欢迎亲临我们的实体展厅，现场体验全套高品质工程解决方案",
    ],
  },
  {
    id: "bathroom-wsj2502-2503-meridian-grey",
    name: "WSJ2502 & WSJ2503 Luxury Meridian Grey Bathroom Vanity Suite (60–120cm)",
    nameZh: "WSJ2502 / WSJ2503 系列子午灰轻奢极简浴室柜 (60–120cm)",
    category: "Bathroom & Sanitary Ware",
    categoryKey: "bathroom-home",
    categoryZh: "卫浴家居与岩板定制",
    modes: ["buy"],
    image: "/products/hengzhun/wsj2502-2503.jpg",
    gallery: [
      "/products/hengzhun/wsj2502-2503.jpg",
      "/products/hengzhun/wsj2502-2503-2.jpg",
      "/products/hengzhun/wsj2502-2503-3.jpg",
      "/products/hengzhun/wsj2502-2503-4.jpg",
      "/products/hengzhun/wsj2502-2503-5.jpg",
      "/products/hengzhun/wsj2502-2503-6.jpg",
    ],
    tagline: "WSJ2502 (60–120cm) & WSJ2503 (60–100cm) in luxury Meridian Grey lacquer",
    taglineZh: "WSJ2502 (60–120cm) 与 WSJ2503 (60–100cm) 子午灰极简哑光",
    description:
      "High-end contemporary bathroom vanity sets in sophisticated Meridian Grey (子午灰). WSJ2502 spans sizes from 60 cm to 120 cm. WSJ2503 spans 60 cm to 100 cm. Featuring seamless integrated basin options, concealed bevel handles, partitioned storage, and moisture-proof lacquer.",
    descriptionZh:
      "以子午灰为主基调的高定极简浴室柜双子星。WSJ2502 覆盖 60–120cm；WSJ2503 覆盖 60–100cm。采用 45° 倒角隐形暗拉手、多维分区储物与防潮无缝烤漆工艺，搭配超薄极简大理石岩板台面，彰显现代大宅精英审美。",
    buyPrice: "Factory Direct",
    buyUnit: "set (WSJ2502 / WSJ2503 models)",
    buyUnitZh: "套 (含柜体、台面与镜柜)",
    badge: "Elite Minimalist",
    badgeZh: "精英极简",
    specs: [
      {
        label: "Finish Tone",
        labelZh: "主色漆面",
        value: "Meridian Grey High-Grade Matte Lacquer (子午灰)",
        valueZh: "子午灰高定哑光亲肤环保烤漆",
      },
      {
        label: "WSJ2502 Specifications",
        labelZh: "WSJ2502 尺寸",
        value: "60cm – 120cm Widths | Pure Sintered Slab Basin",
        valueZh: "60cm 至 120cm 规格 | 纯岩板无缝台盆",
      },
      {
        label: "WSJ2503 Specifications",
        labelZh: "WSJ2503 尺寸",
        value: "60cm – 100cm Widths | Undermount Basin Option",
        valueZh: "60cm 至 100cm 规格 | 经典台下盆配置",
      },
      {
        label: "Countertop Options",
        labelZh: "岩板台面选择",
        value: "Seamless Rock Slab Basin or Undermount Basin",
        valueZh: "一体式热弯斜坡岩板无缝盆 或 经典台下盆",
      },
    ],
    features: [
      "Ultra-matte anti-scratch surface resistant to fingerprints, chemical cleaners, and hot water",
      "Ergonomic bevel pull drawers with heavy-duty full-extension under-drawer sliders",
      "Visit our physical showroom to experience these solutions live",
    ],
    featuresZh: [
      "超哑光亲肤抗刮伤表面，抗指纹易打理，耐受各类卫浴清洁剂与热蒸汽",
      "人体工学 45 度隐藏式斜切拉手，搭配隐藏式底部全拉阻尼滑轨，顺滑安静",
      "欢迎亲临我们的实体展厅，现场体验全套高品质工程解决方案",
    ],
  },
  {
    id: "bathroom-wsj2504-ivory-white",
    name: "WSJ2504 Series Contemporary Ivory White Sintered Stone Vanity (60–120cm)",
    nameZh: "WSJ2504 系列象牙白法式轻奢岩板浴室柜 (60–120cm)",
    category: "Bathroom & Sanitary Ware",
    categoryKey: "bathroom-home",
    categoryZh: "卫浴家居与岩板定制",
    modes: ["buy"],
    image: "/products/hengzhun/wsj2504.jpg",
    gallery: [
      "/products/hengzhun/wsj2504.jpg",
      "/products/hengzhun/wsj2504-2.jpg",
      "/products/hengzhun/wsj2504-3.jpg",
      "/products/hengzhun/wsj2504-4.jpg",
      "/products/hengzhun/wsj2504-6.jpg",
    ],
    tagline: "60–120 cm sizes, pure Ivory White (象牙白) baked enamel finish",
    taglineZh: "60–120cm 规格可选，高定纯粹象牙白烤漆与岩板",
    description:
      "Bright, elegant, and timeless bathroom vanity suite in pure Ivory White (象牙白). Sizes range from 60 cm to 120 cm. Features premium baked enamel lacquer, pure white microcrystalline sintered stone countertop, deep ceramic washbowl, anti-fog LED smart mirror, and dustproof storage cabinets.",
    descriptionZh:
      "明亮通透、典雅永恒的象牙白法式极简浴室柜。涵盖 60cm、70cm、80cm、90cm、100cm、120cm 全规格。采用多道烤漆工艺的纯正象牙白色调，搭配纯白微晶石英岩板台面、加深大容量陶瓷面盆、环形柔光防雾智能化妆镜与封闭防尘储物抽屉。",
    buyPrice: "Factory Direct",
    buyUnit: "set (60–120cm range)",
    buyUnitZh: "套 (60–120cm 规格可选)",
    badge: "Ivory Elegance",
    badgeZh: "法式象牙白",
    specs: [
      {
        label: "Finish & Color",
        labelZh: "涂装色系",
        value: "Pure Ivory White High-Density Enamel (象牙白)",
        valueZh: "纯正象牙白高密度静电烤漆",
      },
      {
        label: "Size Configurations",
        labelZh: "尺寸规格",
        value: "60cm, 70cm, 80cm, 90cm, 100cm, 120cm",
        valueZh: "60cm、70cm、80cm、90cm、100cm、120cm",
      },
      {
        label: "Cabinet Configuration",
        labelZh: "柜体配置",
        value: "Smart LED Mirror + Sintered Countertop + Solid Wood Base",
        valueZh: "智能LED镜柜 + 纯白岩板台面 + 实木防水主柜",
      },
      {
        label: "Countertop",
        labelZh: "台面材质",
        value: "Pure White Sintered Stone (Mohs 6.5, Non-porous)",
        valueZh: "纯白纳米微晶岩板（莫氏6.5硬度，致密不吸污）",
      },
    ],
    features: [
      "Illuminates windowless and compact bathrooms, expanding visual perception of space",
      "Yellowing-resistant UV lacquer formula tested against equatorial sunshine and humidity",
      "Anti-fog illuminated mirror with intuitive capacitive touch sensor",
    ],
    featuresZh: [
      "大幅提升暗卫与紧凑型卫生间的视觉亮度与通透感，放大空间视野",
      "添加耐黄变抗 UV 涂料配方，轻松抵御非洲高温高湿气候侵蚀",
      "防雾智能补光镜柜，电容触控秒级响应，梳妆更清晰",
    ],
  },
  {
    id: "bathroom-wsj2505-executive",
    name: "WSJ2505 Series Executive Solid Walnut & Snowflake Rock Slab Vanity (80–100cm)",
    nameZh: "WSJ2505 系列高定胡桃木/雪花灰豪宅大平层浴室柜 (80–100cm)",
    category: "Bathroom & Sanitary Ware",
    categoryKey: "bathroom-home",
    categoryZh: "卫浴家居与岩板定制",
    modes: ["buy"],
    image: "/products/hengzhun/wsj2505.jpg",
    gallery: [
      "/products/hengzhun/wsj2505.jpg",
      "/products/hengzhun/wsj2505-2.jpg",
    ],
    tagline: "80–100 cm sizes, luxury walnut grain with snowflake stone",
    taglineZh: "80–100cm 豪宅尊贵规格，实木胡桃木纹与雪花灰岩板",
    description:
      "Executive grade master bathroom vanity crafted with solid walnut wood core and premium Snowflake Grey (胡桃木 / 雪花灰) rock slab. Available in 80 cm, 90 cm, and 100 cm sizes. Engineered for luxury penthouses, presidential suites, and high-end residences. Includes time & temperature digital LED mirror display.",
    descriptionZh:
      "针对别墅大宅与行政套房研发的高级定制浴室柜，选用北美优质胡桃木实木芯材搭配雪花灰奢石级岩板台面。提供 80cm、90cm、100cm 三大豪宅首选规格。标配时间与温度数显智能防雾镜柜、超宽储物格与奢华拉丝金属脚托。",
    buyPrice: "Factory Direct",
    buyUnit: "unit (80–100cm options)",
    buyUnitZh: "套 (80–100cm 豪宅规格)",
    badge: "Executive Class",
    badgeZh: "行政大平层",
    specs: [
      {
        label: "Finish & Timber",
        labelZh: "木材与饰面",
        value: "FAS Grade Solid Walnut Core + Snowflake Grey Sintered Stone",
        valueZh: "FAS级实木胡桃木内芯 + 雪花灰高密度岩板台面",
      },
      {
        label: "Executive Sizes",
        labelZh: "行政规格",
        value: "80 cm | 90 cm | 100 cm Custom Options",
        valueZh: "80公分 | 90公分 | 100公分 定制可选",
      },
      {
        label: "Mirror Features",
        labelZh: "镜面科技",
        value: "Smart Defog + LED Backlight + Digital Clock & Temp Display",
        valueZh: "智能电热除雾 + 环绕背光 + 实时时间温度数字显示",
      },
    ],
    features: [
      "Hand-selected FAS walnut veneers with rich, continuous book-matched grain",
      "Reinforced heavy-load hanging brackets supporting up to 200 kg safely",
      "Visit our physical showroom to experience these solutions live",
    ],
    featuresZh: [
      "甄选北美进口天然胡桃木对纹拼接，纹理舒展连贯，尽显大宅气度",
      "加厚钢质重型悬挂码，实测承重高达 200 公斤以上，安全稳如泰山",
      "欢迎亲临我们的实体展厅，现场体验全套高品质工程解决方案",
    ],
  },
  {
    id: "bathroom-wsj2506-2508-urban-grey",
    name: "WSJ2506 / WSJ2507 / WSJ2508 Urban Minimalist Grey Series (60–100cm)",
    nameZh: "WSJ2506 / 2507 / 2508 现代极简灰阶浴室柜 (深灰 / 子午灰 / 浅灰)",
    category: "Bathroom & Sanitary Ware",
    categoryKey: "bathroom-home",
    categoryZh: "卫浴家居与岩板定制",
    modes: ["buy"],
    image: "/products/hengzhun/wsj2506-2508.jpg",
    gallery: [
      "/products/hengzhun/wsj2506-2508.jpg",
      "/products/hengzhun/wsj2506-2508-2.jpg",
      "/products/hengzhun/wsj2506-2508-3.jpg",
      "/products/hengzhun/wsj2506-2508-4.jpg",
      "/products/hengzhun/wsj2506-2508-5.jpg",
      "/products/hengzhun/wsj2506-2508-6.jpg",
    ],
    tagline: "Deep Grey (WSJ2506), Meridian Grey (WSJ2507), Light Grey (WSJ2508)",
    taglineZh: "深灰 (WSJ2506)、子午灰 (WSJ2507)、浅灰 (WSJ2508) 极简灰阶美学",
    description:
      "Modern urban grey palette vanity collection designed for contemporary apartments and commercial developments. WSJ2506 (Deep Grey 深灰): 60–100 cm. WSJ2507 (Meridian Grey 子午灰): 70–100 cm. WSJ2508 (Light Grey 浅灰): 60–100 cm. Offers unmatched durability and high cost-performance for residential projects.",
    descriptionZh:
      "专为城市高端公寓与精品工程定制的极简灰阶浴室柜三剑客。WSJ2506（深灰，60–100cm）、WSJ2507（子午灰，70–100cm）与 WSJ2508（浅灰，60–100cm）。采用多层实木耐潮基板、耐磨石英岩板台面与高清银镜，兼顾极高耐用性与工程适配度。",
    buyPrice: "Factory Direct",
    buyUnit: "vanity unit (60–100cm sizes)",
    buyUnitZh: "套 (60–100cm 灰阶可选)",
    badge: "Value Project",
    badgeZh: "工程优选",
    specs: [
      {
        label: "WSJ2506 (深灰 Deep Grey)",
        labelZh: "WSJ2506 深灰规格",
        value: "60–100 cm Widths | Engineered Solid Wood Substrate",
        valueZh: "60–100公分宽度 | 多层实木耐潮基板",
      },
      {
        label: "WSJ2507 (子午灰 Meridian Grey)",
        labelZh: "WSJ2507 子午灰规格",
        value: "70–100 cm Widths | Anti-Scratch Rock Slab",
        valueZh: "70–100公分宽度 | 耐磨石英岩板台面",
      },
      {
        label: "WSJ2508 (浅灰 Light Grey)",
        labelZh: "WSJ2508 浅灰规格",
        value: "60–100 cm Widths | High-Definition Silver Mirror",
        valueZh: "60–100公分宽度 | 高清防雾银镜",
      },
      {
        label: "Substrate",
        labelZh: "柜体基材",
        value: "Multi-Layer Waterproof Solid Wood Board",
        valueZh: "多层加厚卫浴级防水实木免漆板",
      },
    ],
    features: [
      "Three nuanced shades of grey to match any ceramic tile or polished concrete wall palette",
      "Highly competitive project procurement pricing for multi-unit apartment complexes",
      "Visit our physical showroom to experience these solutions live",
    ],
    featuresZh: [
      "深灰、子午灰、浅灰三种细腻色阶，完美搭配瓷砖、微水泥与水磨石背景墙",
      "面向地产精装房、连锁酒店及公寓开发商提供极具竞争力的大宗采购优势",
      "欢迎亲临我们的实体展厅，现场体验全套高品质工程解决方案",
    ],
  },
  {
    id: "bathroom-wsj2509-2510-khaki-grey",
    name: "WSJ2509 / WSJ2510 Series Modern Khaki Grey Vanity (70–100cm)",
    nameZh: "WSJ2509 / WSJ2510 系列卡其灰轻奢浴室柜 (70–100cm)",
    category: "Bathroom & Sanitary Ware",
    categoryKey: "bathroom-home",
    categoryZh: "卫浴家居与岩板定制",
    modes: ["buy"],
    image: "/products/hengzhun/wsj2509-2510.jpg",
    gallery: [
      "/products/hengzhun/wsj2509-2510.jpg",
      "/products/hengzhun/wsj2509-2510-2.jpg",
      "/products/hengzhun/wsj2509-2510-3.jpg",
      "/products/hengzhun/wsj2509-2510-4.jpg",
    ],
    tagline: "70–100 cm sizes, warm elegant Khaki Grey (卡其灰) lacquer & rock slab",
    taglineZh: "70–100cm 尺寸，典雅卡其灰漆面与超薄岩板盆",
    description:
      "Warm, modern, and sophisticated vanity series in gentle Khaki Grey (卡其灰). Sizes range across 70 cm, 80 cm, 90 cm, and 100 cm. Combines soft neutral warmth with Italian minimalist lines, paired with anti-scratch sintered rock slabs and intelligent anti-fog mirror cabinetry.",
    descriptionZh:
      "融合意式极简与温暖治愈调性的卡其灰（卡其灰）浴室柜系列。规格覆盖 70cm、80cm、90cm、100cm。打破冷感灰调，呈现温润的大地质感，搭配抗污耐磨岩板台面与智能触控除雾镜柜，营造高品质静谧卫浴空间。",
    buyPrice: "Factory Direct",
    buyUnit: "unit (70–100cm options)",
    buyUnitZh: "套 (70–100cm 规格可选)",
    badge: "Warm Neutral",
    badgeZh: "温润卡其灰",
    specs: [
      {
        label: "Finish & Color",
        labelZh: "饰面与色彩",
        value: "Khaki Grey Matte Lacquer (卡其灰)",
        valueZh: "卡其灰哑光亲肤环保免漆板/烤漆",
      },
      {
        label: "Available Widths",
        labelZh: "宽度尺寸",
        value: "70 cm, 80 cm, 90 cm, 100 cm",
        valueZh: "70公分、80公分、90公分、100公分",
      },
      {
        label: "Key Features",
        labelZh: "核心亮点",
        value: "Anti-Scratch Rock Slab + Soft-Close Hydraulic Drawers",
        valueZh: "抗污耐磨岩板 + 静音液压阻尼抽屉",
      },
    ],
    features: [
      "Sophisticated earthy khaki undertones providing a cozy spa atmosphere in residential bathrooms",
      "High-density ceramic basin glazed under 1280°C for smooth anti-bacterial hygiene",
      "Visit our physical showroom to experience these solutions live",
    ],
    featuresZh: [
      "独特的温暖大地卡其灰底色，营造如高端温泉水疗 SPA 般的静谧放松氛围",
      "1280℃ 高温煅烧自洁纳米银离子抗菌釉面盆，污垢不易附着一冲即净",
      "欢迎亲临我们的实体展厅，现场体验全套高品质工程解决方案",
    ],
  },
  // Bathroom vanities, laundry cabinets and decorative lighting from the supplier catalogues
  // Thinda lighting and display products from the company profile
  ...THINDA_PRODUCTS,
  ...CATALOG_PRODUCTS,
];

export const CATEGORIES = [
  { id: "all", labelEn: "All Products", labelZh: "全部产品" },
  { id: "led-screens", labelEn: "LED Screens", labelZh: "LED显示屏" },
  { id: "solar-storage", labelEn: "Solar & Energy Storage", labelZh: "太阳能与储能" },
  { id: "bathroom-home", labelEn: "Bathroom & Sanitary Ware", labelZh: "卫浴家居与岩板定制" },
  { id: "doors", labelEn: "Doors & Windows", labelZh: "高端门窗定制" },
  { id: "decorative", labelEn: "Pendant & Decorative", labelZh: "吊灯与艺术装饰灯" },
  { id: "indoor-home", labelEn: "Table & Floor Lamps", labelZh: "台灯、落地灯与家居" },
  { id: "stage-events", labelEn: "Stage & Event Lights", labelZh: "舞台与活动灯光" },
  { id: "street-traffic", labelEn: "Street & Traffic Lights", labelZh: "道路与交通灯" },
  { id: "building-facade", labelEn: "Building & Facades", labelZh: "建筑与立面亮化" },
  { id: "landscape", labelEn: "Lawn & Landscape", labelZh: "草坪与园林景观" },
] as const;
