// Direct URLs for project images
export const IMG = {
  life: "/images/hq-building.jpg",
  mashariki: "/images/hq-building.jpg",
  hqBuilding: "/images/hq-building.jpg",
  cityNightAerial: "/images/city-night-aerial.jpg",
  cityLedAerial: "/images/city-led-aerial.jpg",
  batteryStorage: "/images/battery-storage.jpg",
  solarHomeDiagram: "/images/solar-home-diagram.jpg",
  smartCityDiagram: "/images/smart-city-diagram.jpg",
  solarParkingCanopy: "/images/solar-parking-canopy.jpg",
  evChargers: "/images/ev-chargers.jpg",
  waterfrontPavilion: "/images/waterfront-pavilion.jpg",
  urbanNightWaterfront: "/images/urban-night-waterfront.jpg",
  landscapePlaza: "/images/landscape-plaza.jpg",
  stadiumAerial: "/images/stadium-aerial.jpg",
  stationHallLighting: "/images/station-hall-lighting.jpg",
  concertStage: "/images/concert-stage.jpg",
  indoorLamps: "/images/indoor-lamps.jpg",
  stageMovingLight: "/images/stage-moving-light.jpg",
  // New Stadium Images
  stadiumLights1: "/images/stadium-lights-1.jpg",
  stadiumLights2: "/images/stadium-lights-2.jpg",
  stadiumLights3: "/images/stadium-lights-3.jpg",
  // New Product Images
  productSolar: "/images/product-solar-panel.jpg",
  productInverter: "/images/product-inverter.jpg",
  productBattery: "/images/product-battery.jpg",
  productPanel: "/images/product-panel.jpg",
  // New Stage Images
  stageRigging: "/images/stage-rigging.jpg",
  stageScreen: "/images/stage-screen.jpg",
  stageConcert: "/images/stage-concert.jpg",
  stageLighting: "/images/stage-lighting.jpg",
  lawnLamps: "/images/lawn-lamps.jpg",
  // Displays
  ledIndoorScreen: "/images/led-indoor-screen.jpg",
  ledOutdoorScreen: "/images/led-outdoor-screen.jpg",
  ledTransparent: "/images/led-transparent.jpg",
  // Products / infrastructure
  longiPanel: "/images/longi-panel.jpg",
  megatankStorage: "/images/megatank-storage.jpg",
  smartStreetLamp: "/images/smart-street-lamp.jpg",
  ebikeCharging: "/images/ebike-charging.jpg",
};

export type ImgKey = keyof typeof IMG;

export interface GalleryItem {
  key: ImgKey;
  /** Optional direct image path. Swap in a real asset photo here at any time. */
  img?: string;
  alt: string;
  caption: string;
  category:
    | "Urban Lighting"
    | "Landscape"
    | "Solar & Storage"
    | "Smart City"
    | "Displays"
    | "Stadium"
    | "Stage"
    | "Products"
    | "Corporate";
  /** Long-form description shown in the detail view. */
  description?: string;
  /** Technical specifications shown as a table in the detail view. */
  specs?: { label: string; value: string }[];
  /** Structural / engineering features. */
  features?: string[];
  /** Case study note. */
  caseStudy?: string;
  /** Extra search terms. */
  tags?: string[];
}

const LED_DESC =
  "Professional indoor and outdoor LED display screens, providing high-brightness, seamless panoramic visual systems tailored for commercial advertising, stadiums, concerts, and cultural tourism night tours.";

export const GALLERY: GalleryItem[] = [
  {
    key: "hqBuilding",
    alt: "Mashariki Life headquarters building in Rwanda",
    caption: "Mashariki Life headquarters, Kigali",
    category: "Corporate",
  },
  {
    key: "cityNightAerial",
    alt: "Aerial night view of an illuminated city district",
    caption: "Urban night lighting master plan",
    category: "Urban Lighting",
  },
  {
    key: "cityLedAerial",
    alt: "Aerial view of a city with large architectural LED media facades",
    caption: "Media facade & architectural LED",
    category: "Displays",
  },
  {
    key: "batteryStorage",
    alt: "Container battery storage next to a utility solar field",
    caption: "Utility battery energy storage",
    category: "Solar & Storage",
  },
  {
    key: "solarHomeDiagram",
    alt: "Diagram of a residential solar PV system",
    caption: "Residential solar PV system",
    category: "Solar & Storage",
  },
  {
    key: "smartCityDiagram",
    alt: "Smart city data collection and power distribution diagram",
    caption: "Smart city power & data network",
    category: "Smart City",
  },
  {
    key: "solarParkingCanopy",
    alt: "Solar parking canopy with integrated EV chargers",
    caption: "Solar parking canopy",
    category: "Solar & Storage",
  },
  {
    key: "evChargers",
    alt: "Line-up of DC fast EV charging stations",
    caption: "EV chargers & infrastructure",
    category: "Smart City",
  },
  {
    key: "waterfrontPavilion",
    alt: "Landscape-lit waterfront pavilion at night",
    caption: "Waterfront public realm",
    category: "Landscape",
  },
  {
    key: "urbanNightWaterfront",
    alt: "Waterfront skyline illuminated at night",
    caption: "Urban waterfront lighting",
    category: "Urban Lighting",
  },
  {
    key: "landscapePlaza",
    alt: "Historic plaza with immersive projection lighting",
    caption: "Historic plaza lighting",
    category: "Landscape",
  },
  {
    key: "stadiumAerial",
    alt: "Aerial night view of an illuminated stadium",
    caption: "Sports stadium lighting",
    category: "Stadium",
  },
  {
    key: "stationHallLighting",
    alt: "Grand transit station hall with linear functional lighting",
    caption: "Transit hub lighting",
    category: "Urban Lighting",
  },
  {
    key: "concertStage",
    alt: "Large outdoor concert stage with LED wall animations",
    caption: "Live event production & stages",
    category: "Stage",
  },
  {
    key: "indoorLamps",
    alt: "Curated indoor decorative and floor lamps",
    caption: "Bespoke indoor lighting",
    category: "Landscape",
  },
  {
    key: "stageMovingLight",
    alt: "Professional moving-head stage fixture close-up",
    caption: "Stage dynamic fixtures",
    category: "Stage",
  },

  // New Stadium Additions
  {
    key: "stadiumLights1",
    alt: "Professional arena sports lighting setup",
    caption: "Arena floodlighting system",
    category: "Stadium",
  },
  {
    key: "stadiumLights2",
    alt: "High Mast floodlights illuminating sports field",
    caption: "High mast athletic lighting",
    category: "Stadium",
  },
  {
    key: "stadiumLights3",
    alt: "LED perimeter display board across the stadium track",
    caption: "Perimeter digital signage",
    category: "Stadium",
  },

  // New Products Additions
  {
    key: "productSolar",
    alt: "High efficiency mono solar panels",
    caption: "Monocrystalline Solar Modules",
    category: "Products",
  },
  {
    key: "productInverter",
    alt: "Smart hybrid solar inverter unit system",
    caption: "Hybrid Power Inverters",
    category: "Products",
  },
  {
    key: "productBattery",
    alt: "Lithium ion home storage battery bank module",
    caption: "Residential Energy Storage",
    category: "Products",
  },
  {
    key: "productPanel",
    alt: "Solar PV commercial deployment blueprint",
    caption: "Commercial PV Modules",
    category: "Products",
  },

  // New Stage Additions
  {
    key: "stageRigging",
    alt: "Heavy duty concert stage structural truss rigging",
    caption: "Aluminum Truss Systems",
    category: "Stage",
  },
  {
    key: "stageScreen",
    alt: "High definition rental LED display screen panels",
    caption: "Rental LED Wall Modules",
    category: "Stage",
  },
  {
    key: "stageConcert",
    alt: "Immersive concert performance beam laser system",
    caption: "Live Event Laser Systems",
    tags: ["concert", "laser", "beam", "stage", "live event", "performance", "Events"],
    specs: [
      { label: "Laser power", value: "10 W – 50 W" },
      { label: "Beam divergence", value: "< 0.5 mrad" },
      { label: "Control", value: "DMX512 / ILDA / Art-Net" },
    ],
    category: "Corporate",
  },
  {
    key: "stageLighting",
    alt: "DMX controlled stage moving lights lineup",
    caption: "Intelligent Beam Fixtures",
    category: "Stage",
  },
  {
    key: "lawnLamps",
    alt: "Decorative outdoor lawn and garden lamps",
    caption: "Decorative Lawn & Garden Lamps",
    category: "Landscape",
  },

  // LED display screens
  {
    key: "ledIndoorScreen",
    alt: "Indoor fine-pitch LED display screen wall in a commercial lobby",
    caption: "Indoor LED Display Screen",
    category: "Displays",
    description: LED_DESC,
    tags: ["LED screen", "LED display", "video wall", "fine pitch", "indoor screen"],
    specs: [
      { label: "Pixel pitch", value: "P0.9 / P1.25 / P1.53 / P1.86 / P2.5" },
      { label: "Brightness", value: "600 – 1,200 nits" },
      { label: "Refresh rate", value: "3,840 Hz – 7,680 Hz" },
      { label: "Contrast ratio", value: "10,000:1" },
      { label: "Cabinet", value: "600 × 337.5 mm die-cast aluminium, 600 mm × 337.5 mm modular" },
      { label: "Viewing angle", value: "160° horizontal / 160° vertical" },
      { label: "Lifespan", value: "100,000 hrs, ≤ 0.0001% failure rate" },
    ],
    features: [
      "Seamless magnetic front-service modules for zero-downtime maintenance",
      "Ultra-slim cabinet depth for wall-mounted and flush installations",
      "Common-cathode drive for 20–30% lower power consumption",
      "Curved, corner and ceiling configurations from the same cabinet family",
    ],
    caseStudy:
      "Deployed as a corporate lobby video wall and control-room display for commercial advertising clients across Kigali, delivering seamless panoramic content at close viewing distances.",
  },
  {
    key: "ledOutdoorScreen",
    alt: "Large outdoor LED advertising display screen on a building facade",
    caption: "Outdoor LED Display Screen",
    category: "Displays",
    description: LED_DESC,
    tags: ["LED screen", "LED display", "billboard", "outdoor screen", "media facade"],
    specs: [
      { label: "Pixel pitch", value: "P3 / P4 / P5 / P6.67 / P8 / P10" },
      { label: "Brightness", value: "5,500 – 10,000 nits" },
      { label: "Protection rating", value: "IP66 front / IP65 rear" },
      { label: "Refresh rate", value: "3,840 Hz+" },
      { label: "Cabinet", value: "960 × 960 mm waterproof die-cast aluminium" },
      { label: "Operating temperature", value: "-20 °C to +55 °C" },
      { label: "Control", value: "Novastar / Colorlight, 4G + remote brightness sensing" },
    ],
    features: [
      "High-brightness, sunlight-readable panels with auto ambient dimming",
      "Wind-load rated steel structure engineering for facade and pole mounting",
      "Seamless panoramic splicing for stadium perimeter and rooftop billboards",
      "Hot-swappable power and receiving cards, rear or front service",
    ],
    caseStudy:
      "Used for stadium perimeter boards, concert main screens and cultural tourism night-tour projection walls, where high brightness and weatherproofing are critical.",
  },
  {
    key: "ledTransparent",
    alt: "Transparent LED film display on a glass curtain wall",
    caption: "Transparent & Flexible LED",
    category: "Displays",
    description: LED_DESC,
    tags: ["LED screen", "transparent LED", "glass display", "flexible LED"],
    specs: [
      { label: "Transparency", value: "70 – 90%" },
      { label: "Pixel pitch", value: "P3.9 – P15.6" },
      { label: "Brightness", value: "4,000 – 6,000 nits" },
      { label: "Weight", value: "≈ 12 kg/m²" },
      { label: "Thickness", value: "10 mm strip / flexible silicone modules" },
    ],
    features: [
      "Mounts directly onto glass curtain walls without blocking daylight",
      "Flexible modules bend to columns, arches and cylinders",
      "Low power draw suitable for retail storefronts and hotel atriums",
    ],
    caseStudy:
      "Applied to retail storefronts and hospitality atriums for media facade advertising.",
  },

  // Solar & storage flagship products
  {
    key: "longiPanel",
    alt: "LONGi Hi-MO 9 bifacial solar PV module array",
    caption: "LONGi Hi-MO 9 PV Modules",
    category: "Products",
    description:
      "LONGi Hi-MO 9 LR8-66HYD (635~670M) high-efficiency bifacial modules built on HPBC 2.0 back-contact technology, with a full-screen anti-dust and anti-snow design for demanding utility and C&I sites.",
    tags: ["solar panel", "PV module", "LONGi", "Hi-MO 9", "bifacial"],
    specs: [
      { label: "Model", value: "LONGi Hi-MO 9 LR8-66HYD (635~670M)" },
      { label: "Power output", value: "635 W – 670 W" },
      { label: "Cell technology", value: "HPBC 2.0 back-contact (BC)" },
      { label: "Module efficiency", value: "up to 24.8%" },
      { label: "Bifaciality", value: "≈ 80%" },
      { label: "Temperature coefficient", value: "-0.26 %/°C" },
      { label: "Warranty", value: "15-year product / 30-year power output" },
    ],
    features: [
      "Full-screen anti-dust and anti-snow design — no front busbars to trap soiling",
      "BC technology removes front-side shading for higher active area",
      "Superior low-irradiance and high-temperature performance",
      "Reinforced frame rated for heavy snow and high wind loads",
    ],
    caseStudy: "Specified for utility-scale and commercial rooftop plants across East Africa.",
  },
  {
    key: "megatankStorage",
    alt: "Megatank GC series commercial and industrial battery energy storage cabinet",
    caption: "Megatank GC Energy Storage",
    category: "Solar & Storage",
    description:
      "Megatank GC Series all-in-one commercial & industrial battery energy storage, scaling from 25 kW / 50 kWh up to 100 kW / 239 kWh, rated for both indoor and outdoor installation.",
    tags: ["energy storage", "BESS", "battery", "Megatank", "C&I"],
    specs: [
      { label: "Series", value: "Megatank GC" },
      { label: "Power / capacity", value: "25 kW / 50 kWh up to 100 kW / 239 kWh" },
      { label: "Cell chemistry", value: "LiFePO₄ (LFP), > 6,000 cycles" },
      { label: "Installation", value: "Indoor or outdoor, IP55 cabinet" },
      { label: "Grid modes", value: "On-grid, off-grid and hybrid with seamless switchover" },
      { label: "Cooling", value: "Integrated liquid/forced-air thermal management" },
      {
        label: "Safety",
        value: "BMS + EMS, aerosol fire suppression, smoke & temperature sensing",
      },
    ],
    features: [
      "All-in-one cabinet: PCS, battery, BMS, EMS and fire protection pre-integrated",
      "Parallel expansion for larger C&I loads",
      "Peak shaving, load shifting and backup power in one system",
      "Remote monitoring and dispatch via cloud EMS",
    ],
    caseStudy:
      "Deployed for factories, hotels and data rooms needing peak shaving and reliable backup.",
  },

  // Lighting infrastructure & mobility
  {
    key: "smartStreetLamp",
    alt: "Multifunctional smart street lamp pole with sensors and communications gear",
    caption: "Smart Street Lamps",
    category: "Smart City",
    description:
      "Multifunctional smart street lamps combining energy-saving LED road lighting with smart dimming, public Wi-Fi, environmental sensing and 5G micro-station readiness on a single pole.",
    tags: [
      "street light",
      "smart pole",
      "5G",
      "wifi",
      "road lighting",
      "lighting design",
      "lights",
    ],
    specs: [
      { label: "Luminaire", value: "60 W – 250 W LED, 140 – 160 lm/W" },
      { label: "Pole height", value: "6 m – 12 m hot-dip galvanised steel" },
      { label: "Control", value: "NB-IoT / LoRa single-lamp control with smart dimming schedules" },
      { label: "Connectivity", value: "Public Wi-Fi AP, 5G micro-station ready mounting bay" },
      {
        label: "Options",
        value: "CCTV, environmental sensors, PA speakers, LED info screen, EV charge point",
      },
      { label: "Protection", value: "IP66 / IK09, surge protection 10 kV" },
    ],
    features: [
      "Adaptive smart dimming cuts energy use by up to 60%",
      "Modular brackets so operators add 5G radios without replacing the pole",
      "Centralised city management platform with fault alerting",
    ],
    caseStudy:
      "Rolled out on municipal roadways and campus precincts as smart-city backbone infrastructure.",
  },
  {
    key: "ebikeCharging",
    alt: "Electric bike charging station and battery swapping cabinet",
    caption: "E-bike Charging & Battery Swap",
    category: "Smart City",
    description:
      "E-bike charging stations and battery swapping systems for urban mobility fleets — QR-activated charging bays and automated swap cabinets that keep riders moving without downtime.",
    tags: ["e-bike", "charging station", "battery swap", "EV", "mobility"],
    specs: [
      { label: "Charging station", value: "6 / 10 / 12-bay, 220 V AC, per-bay metering" },
      { label: "Swap cabinet", value: "8 – 12 slots, 48 V / 60 V / 72 V battery formats" },
      { label: "Swap time", value: "< 20 seconds per exchange" },
      { label: "Activation", value: "QR code, RFID card and mobile app wallet" },
      { label: "Protection", value: "IP54 outdoor cabinet, over-current/over-temperature cut-off" },
      { label: "Connectivity", value: "4G cloud platform with SOC and revenue reporting" },
    ],
    features: [
      "Solar-ready DC input for off-grid and hybrid sites",
      "Independent smoke and temperature sensing in every slot",
      "Fleet dashboard for operators: utilisation, revenue and battery health",
    ],
    caseStudy:
      "Designed for motorcycle-taxi and delivery fleets converting to electric in East African cities.",
  },
];
