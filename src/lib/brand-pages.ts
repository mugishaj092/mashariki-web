// Content for the Landscape Lighting (Thinda) and Green Energy (Thinko) pages.
// The text and photos come from the Mashariki Life company profile.

export type Bi = { en: string; zh: string };

export const pick = (text: Bi, language: string) => (language === "zh" ? text.zh : text.en);

const thinda = (name: string) => `/brands/thinda/${name}.jpg`;
const thinko = (name: string) => `/brands/thinko/${name}.jpg`;

export const BRAND_LOGOS = {
  thinda: "/brands/thinda-logo.png",
  thinko: "/brands/thinko-logo.png",
  mashariki: "/brand-logo.png",
} as const;

/* ------------------------------------------------------------------ */
/* How the group is built: Thinda + Thinko = Mashariki Life            */
/* ------------------------------------------------------------------ */

export const UNION = {
  eyebrow: { en: "How we are built", zh: "我们的构成" },
  title: {
    en: "Two companies joined to make Mashariki Life.",
    zh: "两家公司，合为 Mashariki Life。",
  },
  intro: {
    en: "Thinda and Thinko merged to form Mashariki Life. Thinda is our landscape lighting company. Thinko is our green energy company. Together they give you one team for lighting, energy and better living.",
    zh: "Thinda 与 Thinko 合并，组成了 Mashariki Life。Thinda 是我们的景观照明公司，Thinko 是我们的绿色能源公司。两者合一，为您提供照明、能源与品质生活的一站式团队。",
  },
  thinda: {
    role: { en: "Landscape Lighting", zh: "景观照明" },
    text: {
      en: "City night lighting, road lighting, building lighting and display screens.",
      zh: "城市夜景亮化、道路照明、建筑景观照明及显示屏。",
    },
    link: { en: "See lighting projects", zh: "查看照明项目" },
  },
  thinko: {
    role: { en: "Green Energy", zh: "绿色能源" },
    text: {
      en: "Solar power, energy storage, electric vehicles and charging equipment.",
      zh: "太阳能光伏、储能、新能源车辆及充电设备。",
    },
    link: { en: "See green energy", zh: "查看绿色能源" },
  },
  group: {
    role: { en: "The group", zh: "集团" },
    text: {
      en: "One company for green energy, landscape lighting and quality home living in East Africa.",
      zh: "集绿色能源、景观照明与品质家居于一体，服务东非。",
    },
  },
  youAreHere: { en: "You are here", zh: "当前页面" },
} as const;

/* ------------------------------------------------------------------ */
/* Thinda — Landscape Lighting                                         */
/* ------------------------------------------------------------------ */

export type LightingProject = {
  id: string;
  name: Bi;
  place: Bi;
  service: Bi;
  description: Bi;
  images: string[];
};

export const THINDA = {
  hero: {
    eyebrow: { en: "Landscape Lighting · by Thinda", zh: "景观照明 · Thinda" },
    title: { en: "We light cities, buildings and landmarks.", zh: "点亮城市、建筑与地标。" },
    subtitle: {
      en: "Thinda is the landscape lighting company of Mashariki Life. We design the lighting, supply the products, build the project and maintain it.",
      zh: "Thinda 是 Mashariki Life 旗下的景观照明公司，提供方案设计、产品供货、工程施工与后期运维的一体化服务。",
    },
    image: "/images/urban-night-waterfront.jpg",
    viewProjects: { en: "View projects", zh: "查看项目" },
    contact: { en: "Talk to our team", zh: "联系我们" },
  },
  about: {
    eyebrow: { en: "About Thinda", zh: "关于 Thinda" },
    title: {
      en: "A full landscape lighting service, from design to maintenance.",
      zh: "从设计到运维的景观照明全流程服务。",
    },
    paragraphs: [
      {
        en: "Thinda was established in Rwanda with a mature full-process service system for landscape lighting. It provides integrated one-stop capabilities covering professional scheme design, product supply, engineering construction, post-operation and maintenance, and green lighting solutions.",
        zh: "Thinda 成立于卢旺达，拥有成熟的景观照明全流程服务体系，具备专业的方案设计、产品供货、工程施工、后期运维及绿色照明解决方案等一体化能力。",
      },
      {
        en: "The company also owns a complete authorized industrial chain of high-end indoor and outdoor lighting fixtures from China.",
        zh: "同时拥有完整的中国高端室内外照明灯具产品授权生态产业链。",
      },
      {
        en: "Combining oriental lighting aesthetics with urban development positioning, we adopt energy-saving and low-carbon lighting products to create aesthetic, practical and durable urban lighting systems.",
        zh: "结合东方灯光设计美学与城市发展定位，采用节能低碳照明产品，打造兼具美观性、实用性、耐久性的城市灯光系统。",
      },
      {
        en: "We brighten up city nights, enhance urban recognition and commercial atmosphere, and fuel the growth of the night economy and the image of cities across East Africa.",
        zh: "点亮城市夜景、提升城市辨识度与商业氛围，赋能东非城市夜景经济与城市形象升级。",
      },
    ],
    image: thinda("banner"),
  },
  servicesTitle: { en: "What Thinda does", zh: "Thinda 的业务" },
  productsHeader: {
    eyebrow: { en: "Products we supply", zh: "供应产品" },
    title: { en: "Lighting and display products from Thinda.", zh: "Thinda 照明与显示产品。" },
    subtitle: {
      en: "Thinda holds a complete authorized supply chain of high-end indoor and outdoor lighting fixtures from China. Open a product to see its photos and ask for a quotation.",
      zh: "Thinda 拥有完整的中国高端室内外照明灯具授权产业链。点击产品查看图片并获取报价。",
    },
    view: { en: "View product", zh: "查看产品" },
    all: { en: "See all products", zh: "查看全部产品" },
  },
  services: [
    { en: "Lighting Design", zh: "照明设计" },
    { en: "Lighting Fixtures and Display Screens", zh: "灯具及显示屏" },
    { en: "Intelligent Construction", zh: "智能化建设" },
    { en: "Green Energy", zh: "绿色能源" },
    { en: "Power Supply and Distribution", zh: "供配电" },
    { en: "Construction Engineering", zh: "工程施工" },
  ],
  scopeTitle: { en: "Where we work", zh: "核心业务范围" },
  scope: [
    { en: "Urban nightscape lighting", zh: "城市夜景亮化" },
    { en: "Road lighting", zh: "道路照明" },
    { en: "Architectural landscape lighting", zh: "建筑景观照明" },
    {
      en: "Lighting renovation and upgrading for parks and commercial areas",
      zh: "园区及商业场景灯光改造升级",
    },
  ],
  projectsHeader: {
    eyebrow: { en: "Projects done", zh: "已完成项目" },
    title: { en: "Lighting projects completed by Thinda.", zh: "Thinda 完成的照明项目。" },
    subtitle: {
      en: "Eight landmark projects. Each one shows the place, the work we did and the result.",
      zh: "八个地标项目，逐一呈现项目地点、服务内容与成果。",
    },
  },
  projects: [
    {
      id: "sanya",
      name: { en: "Sanya City", zh: "三亚市" },
      place: { en: "Hainan, China", zh: "中国 海南" },
      service: { en: "Night lighting planning and design", zh: "城市夜景亮化规划设计" },
      description: {
        en: "The whole process of urban lighting planning services: unified planning, key design, step-by-step implementation and unified management.",
        zh: "提供城市照明全流程一体化服务，包含统一整体规划、重点专项设计、分阶段落地施工与标准化统一运维管理。",
      },
      images: ["/images/urban-night-waterfront.jpg", thinda("sanya-2"), thinda("sanya-3"), thinda("sanya-4")],
    },
    {
      id: "xian",
      name: { en: "Xi'an Urban Lighting Planning", zh: "西安城市照明规划" },
      place: { en: "Xi'an, China", zh: "中国 西安" },
      service: {
        en: "Landscape lighting planning and construction",
        zh: "景观照明规划与工程施工",
      },
      description: {
        en: "Creating an intelligent urban lighting management system with clear primary and secondary levels, and a balance of bright and dark.",
        zh: "打造一套主次层次清晰、明暗光影协调的智慧化城市照明综合管理体系。",
      },
      images: [thinda("xian"), thinda("xian-2"), thinda("xian-3")],
    },
    {
      id: "cctv",
      name: { en: "CCTV Shanghai International Media Port", zh: "中央广播电视总台上海国际传媒港" },
      place: { en: "Shanghai, China", zh: "中国 上海" },
      service: {
        en: "Architectural landscape lighting design and construction",
        zh: "建筑景观照明设计与施工",
      },
      description: {
        en: "Different lighting performance systems were designed for the different functions of each building, creating a richly layered night scene. After 26 days of preparation and with 400 high-altitude workers, 360° + 180° panoramic lighting brought a brand-new audio and visual experience, and three firsts were achieved.",
        zh: "根据建筑差异化功能属性定制专属灯光演绎系统，塑造层次饱满的夜间光影环境。本项目筹备周期 26 天，集结 400 名高空作业人员落地施工，创新采用 360° 叠加 180° 全景灯光技术，为观者带来沉浸式全新视听体验，创下三项行业首创纪录。",
      },
      images: [thinda("cctv"), thinda("cctv-2")],
    },
    {
      id: "chongqing",
      name: { en: "Chongqing Xiantao Data Valley", zh: "重庆仙桃数据谷" },
      place: { en: "Chongqing, China", zh: "中国 重庆" },
      service: {
        en: "Architectural landscape lighting design and construction",
        zh: "建筑景观照明设计与施工",
      },
      description: {
        en: "Art of light, wisdom, technology, convergence. Thinda breaks the monotony of light and highlights its vitality. Static light is minimalist yet sophisticated; dynamic light is dazzling without being garish. With tailored and moderate design, we recreate new urban landmarks.",
        zh: "秉持“光之艺术，智慧赋能，科技融合”的创作理念，Thinda 打破传统灯光的单调局限，赋予光影充沛活力；静态光影极简雅致，动态灯光绚丽而不浮夸。我们以量身定制、张弛有度的设计方案，打造全新城市视觉地标。",
      },
      images: [thinda("chongqing"), thinda("chongqing-2")],
    },
    {
      id: "museum",
      name: { en: "Xi'an International Children's Art Museum", zh: "西安国际儿童艺术馆" },
      place: { en: "Xi'an, China", zh: "中国 西安" },
      service: {
        en: "Architectural landscape lighting design and construction",
        zh: "建筑景观照明设计与施工",
      },
      description: {
        en: "As the concept of the \"Arabian Carpet\" evolves into the \"Magic Carpet of Arabia\" and stories from One Thousand and One Nights come to life, China's first international cultural exchange and exhibition center presents \"Art +\". It captures the colors of the heart and unfolds a vibrant fairy-tale world.",
        zh: "当“阿拉伯地毯”的构想演变为“阿拉伯魔毯”，《一千零一夜》的故事在此苏醒，中国首个国际文化交流展示中心呈现“艺术+”，捕捉心灵的色彩，展开一个绚丽的童话世界。",
      },
      images: [thinda("museum"), thinda("museum-2")],
    },
    {
      id: "great-wall",
      name: { en: "Mutianyu Great Wall", zh: "慕田峪长城" },
      place: { en: "Beijing, China", zh: "中国 北京" },
      service: {
        en: "Building renovation, landscape enhancement, lighting design and engineering implementation",
        zh: "建筑改造、景观提升、照明设计与工程实施",
      },
      description: {
        en: "Taking the Great Wall as the core carrier and the mountain terrain as the natural backdrop, we integrate laser equipment, interactive projection, audio acoustics, intelligent lighting and other multimedia technologies. The history, culture and natural scenery of Mutianyu Great Wall are presented through artistic light performances, building a landmark brand for cultural tourism night tours of the Great Wall.",
        zh: "以长城为核心载体、山体为天然背景，融合激光、互动投影、专业音响、艺术灯光等多元多媒体技术，以光影艺术演绎慕田峪长城的厚重历史、人文底蕴与山河盛景，打造长城文旅夜游标杆品牌。",
      },
      images: [thinda("great-wall"), thinda("great-wall-2")],
    },
    {
      id: "jingyuetan",
      name: { en: "Changchun Jingyuetan National Forest Park", zh: "长春净月潭国家森林公园" },
      place: { en: "Changchun, China", zh: "中国 长春" },
      service: {
        en: "Architectural landscape lighting design and construction",
        zh: "建筑景观照明设计与施工",
      },
      description: {
        en: "We shape light and shadow cultural performances through technology, integrating Jingyuetan culture into sound, light and electricity. By combining the virtual and the real, we create a large-scale AR light show with integrated scenes and emotions, enhancing regional vitality.",
        zh: "以数字光影技术塑造沉浸式文化演艺，深度萃取净月潭本土文脉并融入声光电综合演绎；结合虚实融合 AR 技术，打造情景交融、富有情感感染力的大型光影秀，全面提升区域文旅活力与人气。",
      },
      images: [thinda("jingyuetan")],
    },
    {
      id: "airport",
      name: { en: "Beijing Capital International Airport", zh: "北京首都国际机场" },
      place: { en: "Beijing, China", zh: "中国 北京" },
      service: { en: "Architectural landscape lighting", zh: "建筑景观照明" },
      description: {
        en: "Just like a golden dragon soaring through the night sky, the streamlined light strips meander through the magnificent steel structure, showing the grandeur of a major country's gateway. Beijing Capital International Airport is a world-class international hub and the first national gateway of China.",
        zh: "流畅灯带化作腾飞金龙，穿梭盘旋于恢弘的钢结构航站楼之上，以光影尽显国门的磅礴大气。北京首都国际机场是世界级大型国际空港、中国首要国门，我们以定制化建筑景观灯光，匹配国门地标庄重开阔的建筑气质。",
      },
      images: [thinda("airport"), thinda("airport-2")],
    },
  ] as LightingProject[],
  sports: {
    eyebrow: { en: "Stadiums and arenas", zh: "体育场馆" },
    title: {
      en: "Sports venue lighting and display screen projects.",
      zh: "体育场馆照明及显示屏项目。",
    },
    items: [
      { name: { en: "The 2022 FIFA World Cup in Qatar", zh: "2022 卡塔尔世界杯" }, image: thinda("sport-qatar") },
      { name: { en: "2018 FIFA World Cup in Russia", zh: "2018 俄罗斯世界杯" }, image: thinda("sport-russia") },
      { name: { en: "Hangzhou Olympic Sports Center", zh: "杭州奥林匹克体育中心" }, image: thinda("sport-hangzhou") },
      { name: { en: "Chengdu Phoenix Hill Sports Center", zh: "成都凤凰山体育中心" }, image: thinda("sport-chengdu") },
      { name: { en: "The 2021 Women's European Basketball Championship", zh: "2021 女子欧洲篮球锦标赛" }, image: thinda("sport-eurobasket") },
      { name: { en: "Puskas Stadium", zh: "普斯卡什球场" }, image: thinda("sport-puskas") },
      { name: { en: "Beijing Wukesong Ice Sports Center", zh: "北京五棵松冰上运动中心" }, image: thinda("sport-wukesong") },
      { name: { en: "Rizhao International Football Center", zh: "日照国际足球中心" }, image: thinda("sport-rizhao") },
    ],
  },
  streets: {
    eyebrow: { en: "Smart street lamps", zh: "智慧路灯" },
    title: {
      en: "Intelligent energy-saving street lamp renovation projects.",
      zh: "智慧节能路灯改造项目。",
    },
    items: [
      { name: { en: "Street Lamps of Xixiang Sub-district Office (EMC), Shenzhen", zh: "深圳西乡街道办路灯（EMC）" }, image: thinda("street-xixiang") },
      { name: { en: "Smart Street Lamps on Qianhai 1st Road, Shenzhen", zh: "深圳前海一路智慧路灯" }, image: thinda("street-qianhai") },
      { name: { en: "Smart Street Lamps and Landscape Renovation of Jiangnan Avenue, Hangzhou", zh: "杭州江南大道智慧路灯与景观提升改造" }, image: thinda("street-jiangnan") },
      { name: { en: "Street Lamp Renovation in the Central Urban Area of Qiqihar", zh: "齐齐哈尔市中心城区路灯改造" }, image: thinda("street-qiqihar") },
      { name: { en: "Low Location Lighting of Wuyuan Bridge, Xiamen", zh: "厦门五缘湾桥梁低位照明" }, image: thinda("street-wuyuan") },
      { name: { en: "Street Lamp Projects in Jingzhou, Hubei", zh: "湖北荆州道路路灯" }, image: thinda("street-jingzhou") },
    ],
  },
  gallery: {
    eyebrow: { en: "Products and photos", zh: "产品与图片" },
    title: { en: "More lighting products and project photos.", zh: "更多照明产品与项目图片。" },
    subtitle: {
      en: "Filter by category to find what you need.",
      zh: "按类别筛选，快速找到所需内容。",
    },
  },
  cta: {
    title: { en: "Have a place you want to light?", zh: "有需要点亮的场所？" },
    text: {
      en: "Tell us about your city, road, building or park. Thinda will design it, supply it, build it and maintain it.",
      zh: "告诉我们您的城市、道路、建筑或园区需求，Thinda 为您提供设计、供货、施工与运维。",
    },
    primary: { en: "Contact us", zh: "联系我们" },
    secondary: { en: "See Green Energy by Thinko", zh: "查看 Thinko 绿色能源" },
  },
};

/* ------------------------------------------------------------------ */
/* Thinko — Green Energy                                               */
/* ------------------------------------------------------------------ */

export type EnergyCase = {
  id: string;
  name: Bi;
  place: Bi;
  highlight: { value: Bi; label: Bi };
  background: Bi[];
  system: Bi;
  benefits: Bi[];
  images: string[];
};

export const THINKO = {
  hero: {
    eyebrow: { en: "Green Energy · by Thinko", zh: "绿色能源 · Thinko 新科绿能" },
    title: { en: "Clean, steady power for homes and businesses.", zh: "为家庭与企业提供清洁、稳定的电力。" },
    subtitle: {
      en: "Thinko is the green energy company of Mashariki Life. We supply, design, install and maintain solar, energy storage and charging systems.",
      zh: "Thinko 新科绿能是 Mashariki Life 旗下的绿色能源公司，提供光伏、储能与充电系统的产品供应、方案设计、安装施工及运维服务。",
    },
    image: "/images/green-energy-solar.jpg",
    viewSolutions: { en: "View solutions", zh: "查看解决方案" },
    viewProjects: { en: "View projects", zh: "查看项目" },
  },
  about: {
    eyebrow: { en: "About Thinko", zh: "关于 Thinko 新科绿能" },
    title: {
      en: "An innovative technology enterprise that focuses on the integration of green energy and smart cities.",
      zh: "一家聚焦绿色能源与智慧城市融合的创新型科技企业。",
    },
    paragraphs: [
      {
        en: "Thinko Green Energy Technology is registered in Rwanda. Focusing on integrated PV, energy storage and charging solutions as well as solar energy storage technologies, we cooperate with ecological partners in hardware manufacturing and intelligent management to deliver full-cycle local services.",
        zh: "新科绿能成立于卢旺达，以光储充一体化、太阳能储能技术为核心，整合生态伙伴硬件制造、智能管控的本地全流程服务。",
      },
      {
        en: "We provide all-scenario green energy solutions, including high-efficiency, low-carbon and cost-effective photovoltaic and energy storage products for residential and commercial use, household green lighting, new energy vehicles and charging equipment.",
        zh: "提供高效、低碳、低成本的户用及工商业光伏储能产品、家用绿色照明产品、新能源车辆及充电设备等全场景绿色能源解决方案。",
      },
      {
        en: "Backed by China's proven new energy technologies and robust supply chain, we help local clients cut power expenses and resolve unstable power issues by supplying safe, efficient and energy-saving green electricity.",
        zh: "依托中国成熟新能源技术与供应链优势，为当地用户降低用电成本、解决电力不稳难题，持续输送安全、高效、节能的绿色电力。",
      },
    ],
  },
  linesTitle: { en: "What Thinko offers", zh: "Thinko 的业务" },
  lines: [
    { en: "Solar Energy Storage Products", zh: "光伏储能产品" },
    { en: "Solar Household Products", zh: "家用太阳能产品" },
    { en: "Home Green Lighting", zh: "家庭绿色照明" },
    { en: "Commercial & Industrial Green Power Grid", zh: "工商业绿电网" },
    { en: "New Energy Vehicles & Charging Equipment", zh: "新能源车辆及充电设备" },
    { en: "Green Power Engineering Construction", zh: "绿电工程施工" },
  ],
  solutionsHeader: {
    eyebrow: { en: "Our solutions", zh: "解决方案" },
    title: { en: "Three green energy solutions.", zh: "三大绿色能源解决方案。" },
    subtitle: {
      en: "One for the home, one for business and industry, and one that joins solar, storage and vehicle charging.",
      zh: "面向家庭、工商业，以及光伏、储能与充电一体化的三类方案。",
    },
  },
  solutions: [
    {
      id: "home",
      name: { en: "Home Energy Ecological Solution", zh: "家庭能源生态解决方案" },
      forWho: { en: "For homes", zh: "面向家庭" },
      paragraphs: [
        {
          en: "Flexibly integrating energy storage, PV systems, wind turbines, heat pumps and other devices, we create a diversified smart home energy ecosystem. It cuts household power costs, raises self-consumption of on-site renewable power, and offers emergency backup power.",
          zh: "通过灵活配置储能、光伏系统等设备，打造出多元化的家庭智慧能源生态系统，实现降低家庭用电成本、提高新能源发电自耗率以及应急备用电源等功能。",
        },
        {
          en: "The smart energy management system generates optimized operation plans based on user consumption patterns and peak and off-peak tariffs. Compatible with all household scenarios, it enables families to adopt a low-carbon, premium lifestyle.",
          zh: "家庭智慧能源管理系统能够依据用电习惯和峰谷电价制定智能运行方案，适应各类应用场景，助力更多家庭开启全新的低碳品质生活方式。",
        },
      ],
      points: [
        { en: "Lower household power costs", zh: "降低家庭用电成本" },
        { en: "More use of your own solar power", zh: "提高新能源发电自耗率" },
        { en: "Emergency backup power", zh: "应急备用电源" },
      ],
      image: thinko("home-energy"),
    },
    {
      id: "ci",
      name: { en: "C&I Energy Storage Solutions", zh: "工商业储能解决方案" },
      forWho: { en: "For business and industry", zh: "面向工商业" },
      paragraphs: [
        {
          en: "Powered by digital technologies, our energy management system delivers a unified cloud-edge-end collaborative architecture with outstanding flexibility, robust security and autonomous optimization. It serves diverse commercial and industrial settings: zero-carbon industrial parks, regional grid regulation stations, PV-storage charging hubs and high-rise commercial offices.",
          zh: "以数字化技术构建云边端协同体系，具备灵活适配、安全可靠、智能寻优等多重优势，可广泛应用在零碳工业园区、台区电能治理、光储充电站、商业写字楼等工商业场景。",
        },
        {
          en: "The system addresses core operational requirements including peak load shifting, dynamic capacity upgrading, grid demand response and off-grid emergency power supply, enabling stable, low-cost and carbon-efficient energy operation for enterprises.",
          zh: "满足削峰填谷、动态增容、需求侧响应、应急备电等应用需求，助力企业实现稳定、低成本、低碳的能源运营。",
        },
      ],
      points: [
        { en: "Peak load shifting", zh: "削峰填谷" },
        { en: "Dynamic capacity upgrading", zh: "动态增容" },
        { en: "Grid demand response", zh: "需求侧响应" },
        { en: "Off-grid emergency power supply", zh: "应急备电" },
      ],
      image: thinko("ci-storage"),
    },
    {
      id: "pvsc",
      name: { en: "PV-Storage-Charging Integrated Solutions", zh: "光伏储充一体化解决方案" },
      forWho: { en: "Solar + storage + vehicle charging", zh: "光伏 + 储能 + 充电" },
      paragraphs: [
        {
          en: "Integrating PV generation, energy storage and smart chargers, we create an efficient, sustainable clean energy ecosystem. Solar power prioritizes charging loads by day, with excess energy stored for peak-hour discharge to deliver peak shaving and valley filling.",
          zh: "通过整合光伏发电、储能系统和智能充电设备，构建高效可持续的清洁能源生态链。白天光伏发电优先供给充电桩使用，余电存入储能系统；储能设备在电价高峰时段放电，实现削峰填谷。",
        },
        {
          en: "The system supports off-grid operation and uses intelligent dynamic energy scheduling.",
          zh: "系统支持离网运行，采用智能调控技术，动态优化能量流动路径。",
        },
      ],
      points: [],
      image: thinko("pv-storage-charging"),
    },
  ],
  figures: [
    { value: 40, suffix: "%", label: { en: "lower power costs", zh: "用电成本降低" } },
    { value: 95, suffix: "%", label: { en: "overall system efficiency", zh: "系统综合效率" } },
    { value: 60, suffix: "%+", label: { en: "more renewable energy used", zh: "绿电利用率提升" } },
  ],
  figuresNote: {
    en: "Figures for the PV-Storage-Charging Integrated Solution.",
    zh: "以上数据适用于光伏储充一体化解决方案。",
  },
  casesHeader: {
    eyebrow: { en: "Projects done", zh: "已完成项目" },
    title: { en: "Solar and storage projects in Africa.", zh: "非洲光伏储能项目。" },
    subtitle: {
      en: "Four real sites. Each one shows the problem, the system installed and the result.",
      zh: "四个真实项目，逐一呈现项目背景、系统配置与成效。",
    },
  },
  caseLabels: {
    background: { en: "Background", zh: "项目背景" },
    system: { en: "System installed", zh: "系统配置" },
    benefits: { en: "Benefits", zh: "系统成效" },
  },
  cases: [
    {
      id: "school",
      name: { en: "Friend School, Kamusinga", zh: "卡穆辛加友谊学校" },
      place: { en: "Kenya", zh: "肯尼亚" },
      highlight: {
        value: { en: "Up to 75%", zh: "最高 75%" },
        label: { en: "lower electricity costs", zh: "用电开支削减" },
      },
      background: [
        {
          en: "Location: Mt. Elgon, Kimilili Chwele, about 200 km from Nairobi.",
          zh: "位于埃尔贡山基米利利奇韦莱地区，距离内罗毕约 200 公里。",
        },
        {
          en: "Electricity is expensive, about 0.2 USD/kWh. The monthly bill reaches 100,000 to 500,000 KES.",
          zh: "当地电价高昂，约 0.2 美元/千瓦时，学校每月电费支出达 10 万至 50 万肯尼亚先令。",
        },
        {
          en: "High electricity use during the day and low use at night.",
          zh: "用电负荷呈现日间高、夜间低的特点。",
        },
      ],
      system: {
        en: "1 × GC50-100 energy storage unit, 120 × 500 W PV panels",
        zh: "1 台 GC50-100 储能设备，120 块 500W 光伏组件",
      },
      benefits: [
        {
          en: "Cuts electricity costs by up to 75% while ensuring reliable and uninterrupted power.",
          zh: "削减最高 75% 的用电开支，同时提供稳定不间断电力。",
        },
        {
          en: "The money saved can improve learning facilities, expand ICT infrastructure or enhance student welfare.",
          zh: "省下的电费可用于升级教学设施、拓展信息化设备、改善学生福利。",
        },
        {
          en: "Savings from lower electricity bills gradually cover the cost of the system.",
          zh: "依靠电费结余即可逐步收回整套系统投资。",
        },
      ],
      images: [thinko("school"), thinko("school-2"), thinko("school-3")],
    },
    {
      id: "supermarket",
      name: { en: "Supermarket and Wholesale Market", zh: "商超及批发市场" },
      place: { en: "Nairobi, Kenya", zh: "肯尼亚 内罗毕" },
      highlight: {
        value: { en: "About 2 years", zh: "约 2 年" },
        label: { en: "payback period", zh: "投资回本周期" },
      },
      background: [
        {
          en: "Business hours: 9:00 am to 8:00 pm.",
          zh: "经营时段 9:00-20:00。",
        },
        {
          en: "Uses about 30,000 kWh a month, about 1,000 kWh a day. The electricity bill is about 1,500 yuan a day.",
          zh: "月耗电量约 30000 度、日均耗电约 1000 度，单日电费约 1500 元。",
        },
        {
          en: "Higher electricity use during the day and lower use at night.",
          zh: "日间用电高、夜间用电低。",
        },
      ],
      system: {
        en: "1 × GC100-215 energy storage unit, 100 kW PV inverter, 396 × 555 W PV panels",
        zh: "1 台 GC100-215 储能设备，100kW 光伏逆变器，396 块 555W 光伏组件",
      },
      benefits: [
        {
          en: "Strong, high-efficiency power supply that meets large power consumption.",
          zh: "供电功率充足、转换效率优异，可充分满足场地大额用电需求。",
        },
        {
          en: "Switches from on-grid to off-grid in under 20 ms, so the store keeps running during load shedding.",
          zh: "并离网切换响应时间小于 20 毫秒，即便电网限电也能保障商超不间断运营。",
        },
        {
          en: "The owner almost no longer relies on grid electricity.",
          zh: "大幅降低商户对市政电网的依赖。",
        },
      ],
      images: [thinko("supermarket"), thinko("supermarket-2")],
    },
    {
      id: "apartments",
      name: { en: "Eshuko Palace Apartments", zh: "Eshuko Palace 公寓" },
      place: { en: "Kitwe, Zambia", zh: "赞比亚 基特韦" },
      highlight: {
        value: { en: "Reliable power", zh: "稳定供电" },
        label: { en: "no more constant threat of power outages", zh: "彻底摆脱停电困扰" },
      },
      background: [
        {
          en: "Location: Plot 3640B Luangwa Walk, Parklands, Kitwe.",
          zh: "位于基特韦公园区 Luangwa Walk 3640B 号地块。",
        },
        {
          en: "Unreliable energy and frequent blackouts left the apartments in darkness.",
          zh: "公寓长期面临电网供电不稳、频繁停电的难题。",
        },
        {
          en: "Frequent outages forced them to rely on a diesel generator, with high fuel expenses.",
          zh: "为保障日常运营只能依靠柴油发电机，高额燃油成本大幅增加经营负担。",
        },
      ],
      system: {
        en: "1 × GC100-215 energy storage unit, 200 × 640 W PV panels",
        zh: "1 台 GC100-215 储能柜，200 块 640W 高效光伏组件",
      },
      benefits: [
        {
          en: "Business runs smoothly without the constant threat of power outages.",
          zh: "彻底摆脱停电困扰，经营运转稳定有序。",
        },
        {
          en: "Lower operational costs, reliable energy and a better experience for residents.",
          zh: "有效降低运营开支，稳定可靠的电力供给显著提升住户居住体验。",
        },
      ],
      images: [thinko("apartments"), thinko("apartments-2"), thinko("apartments-3")],
    },
    {
      id: "farm",
      name: { en: "Hakuna Matata Farms", zh: "Hakuna Matata 农场" },
      place: { en: "Lusaka, Zambia", zh: "赞比亚 卢萨卡" },
      highlight: {
        value: { en: "Generator replaced", zh: "替代柴油发电机" },
        label: { en: "steady power for pumps and lights", zh: "为水泵与照明提供稳定电力" },
      },
      background: [
        {
          en: "Location: Zambia, with good sunlight conditions.",
          zh: "位于赞比亚，光照资源充足。",
        },
        {
          en: "The local power supply is unstable and the quality of the grid is poor. The farm used diesel power generation before.",
          zh: "电网供电不稳定，农场此前依靠柴油发电机维持关键设备运转。",
        },
        {
          en: "Load: fluorescent lamps and water pumps (motor type).",
          zh: "负载：荧光灯、水泵（电机类）。",
        },
      ],
      system: {
        en: "1 × GC50-100 energy storage unit, 100 × 500 W PV panels",
        zh: "1 台 GC50-100 储能设备，100 块 500W 光伏组件",
      },
      benefits: [
        {
          en: "Seamless transitions keep the farm business running uninterrupted.",
          zh: "供电模式无缝切换，保障农场生产不间断运行。",
        },
        {
          en: "Improved the unstable power supply, replaced the generator, and gives reliable power to loads like water pumps.",
          zh: "解决了当地供电不稳的痛点，替代柴油发电机，为水泵、照明等负载提供稳定可靠的电力保障。",
        },
      ],
      images: [thinko("farm"), thinko("farm-2"), thinko("farm-3")],
    },
  ] as EnergyCase[],
  planned: {
    tag: { en: "Planned project", zh: "规划项目" },
    name: { en: "China Building Materials City in Nairobi (CBM)", zh: "内罗毕中国建材城（CBM）" },
    scope: {
      en: "Architectural Design, Spatial Design, Commercial Planning, Green Energy",
      zh: "建筑设计、空间设计、商业规划、绿色能源",
    },
    description: {
      en: "This project aims to build a modern commercial complex in Nairobi that integrates photovoltaic energy storage, one-stop building materials services and sustainable operations. Through innovative architectural design, spatial planning and commercial layout, it will be an efficient, environmentally friendly and user-friendly building materials procurement and service center for the region.",
      zh: "本项目拟在内罗毕打造一座融合光伏储能、建材一站式服务、可持续运营模式的现代化商业综合体，依托创新的建筑设计、空间规划与商业布局，搭建高效环保、便民友好的建材采购综合服务中心，满足区域日益增长的建材市场需求。",
    },
    images: [thinko("cbm"), thinko("cbm-2")],
  },
  mobility: {
    eyebrow: { en: "Charging and mobility", zh: "充电与出行" },
    title: {
      en: "Full industrial chain eco-solutions for new energy.",
      zh: "新能源全产业链生态方案。",
    },
    text: {
      en: "We also work in green transport, with sales and supporting services for new energy vehicles and electric motorcycles, plus a one-stop battery swapping solution: swapping stations, smart batteries, electric vehicles, localized support and operational consulting.",
      zh: "同时布局绿色交通领域，提供新能源电动汽车、电动摩托车销售及配套服务，并提供一站式换电系统解决方案：换电站、智能电池、电动车、本地化支持与运营咨询。",
    },
    items: [
      { en: "Integrated DC EV Chargers", zh: "直流一体式充电桩" },
      { en: "Split DC EV Chargers", zh: "直流分体式充电桩" },
      { en: "DC Advertising Chargers", zh: "直流广告桩" },
      { en: "AC Advertising Chargers", zh: "交流广告桩" },
      { en: "All-in-One Advertising Chargers", zh: "广告一体桩" },
      { en: "AC-DC Integrated Chargers", zh: "交直流一体桩" },
      { en: "E-bike Charging Stations", zh: "电动自行车充电桩" },
      { en: "E-bike Charging & Battery Swapping Cabinets", zh: "电动自行车充换电柜" },
      { en: "Vehicle Road Emergency Power Supplies", zh: "汽车道路应急救援产品" },
      { en: "Residential Energy Storage Systems", zh: "家庭储能产品" },
      { en: "Commercial & Industrial Energy Storage Systems", zh: "工商业储能产品" },
      { en: "Charging Power Modules", zh: "充电模块" },
    ],
  },
  cta: {
    title: { en: "Want lower power bills and steady power?", zh: "想要更低的电费与更稳定的电力？" },
    text: {
      en: "Tell us about your home, business or site. Thinko will design the right solar and storage system and install it for you.",
      zh: "告诉我们您的家庭、企业或场地需求，Thinko 为您设计并安装合适的光伏储能系统。",
    },
    primary: { en: "Contact us", zh: "联系我们" },
    secondary: { en: "See Landscape Lighting by Thinda", zh: "查看 Thinda 景观照明" },
  },
};
