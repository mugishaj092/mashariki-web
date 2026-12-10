import { useState, useEffect, useMemo, useRef } from "react";
import { createPortal } from "react-dom";
import { createFileRoute, Link } from "@tanstack/react-router";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Phone,
  Search,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Truck,
  Wrench,
  X,
  Zap,
  ZoomIn,
} from "lucide-react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { Section, SectionHeader } from "@/components/site/Section";
import { useI18n } from "@/lib/i18n/i18n";
import { cmsClient } from "@/lib/cms-db";
import { track } from "@/lib/analytics";
import {
  CATEGORIES,
  PRODUCTS,
  WHATSAPP_NUMBER,
  type ProcurementMode,
  type ProductItem,
} from "@/lib/products-data";
import { absoluteUrl, jsonLd, seo } from "@/lib/seo";

export type { ProductItem } from "@/lib/products-data";

export const Route = createFileRoute("/products")({
  head: () => ({
    ...seo({
      title: "Lamps, Solar, LED Screens & Bathroom Vanities — Buy or Rent in Rwanda | Mashariki Life",
      description:
        "Buy or rent in Kigali: pendant, table and floor lamps, street and landscape lights, LED display screens, solar panels, inverters and batteries, stage lights, bathroom vanities and laundry cabinets. Delivery across East Africa.",
      path: "/products",
      image: "/images/indoor-lamps.jpg",
    }),
    scripts: [
      jsonLd({
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Mashariki Life products",
        numberOfItems: PRODUCTS.length,
        itemListElement: PRODUCTS.map((product, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: product.name,
          url: absoluteUrl(`/products/${product.id}`),
        })),
      }),
    ],
  }),
  validateSearch: zodValidator(z.object({ q: fallback(z.string(), "").default("") })),
  component: ProductsPage,
});

function ProductsPage() {
  const { language } = useI18n();
  const isZh = language === "zh";

  // Scroll animations tracking
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.25], [0, 60]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0.75]);

  // Filtering state
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedMode, setSelectedMode] = useState<ProcurementMode>("all");
  // A search from the header arrives as ?q=...
  const { q } = Route.useSearch();
  const [searchQuery, setSearchQuery] = useState<string>(q);
  useEffect(() => {
    if (!q) return;
    setSearchQuery(q);
    setSelectedCategory("all");
    const timer = window.setTimeout(() => {
      document.getElementById("product-catalogue")?.scrollIntoView({ block: "start" });
    }, 300);
    return () => window.clearTimeout(timer);
  }, [q]);

  // Modal states
  const [activeModalProduct, setActiveModalProduct] = useState<ProductItem | null>(null);
  const [modalMode, setModalMode] = useState<"buy" | "rent">("buy");
  // Photo & details viewer: the product being viewed and which of its photos is showing
  const [viewer, setViewer] = useState<{ product: ProductItem; index: number } | null>(null);
  const viewerImages = viewer
    ? viewer.product.gallery?.length
      ? viewer.product.gallery
      : [viewer.product.image]
    : [];
  const viewerOpen = Boolean(viewer);
  const viewerCount = viewerImages.length;

  // Prevent body scrolling when a modal is active
  useEffect(() => {
    if (activeModalProduct || viewerOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [activeModalProduct, viewerOpen]);

  const viewedProductName = viewer?.product.name;
  useEffect(() => {
    if (viewedProductName) track("product_view", viewedProductName);
  }, [viewedProductName]);

  // Keyboard control for the viewer: Escape closes, arrows change photo
  useEffect(() => {
    if (!viewerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setViewer(null);
      else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        const step = e.key === "ArrowRight" ? 1 : -1;
        setViewer((v) => (v ? { ...v, index: (v.index + step + viewerCount) % viewerCount } : v));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [viewerOpen, viewerCount]);

  // Modal form options
  const [productList, setProductList] = useState<ProductItem[]>(PRODUCTS);
  const [quantity, setQuantity] = useState<number>(1);
  const [rentalDuration, setRentalDuration] = useState<string>("1-day");
  const [rentalEventDate, setRentalEventDate] = useState<string>("");
  const [withTechnician, setWithTechnician] = useState<boolean>(true);
  const [withInstallation, setWithInstallation] = useState<boolean>(true);
  const [deliveryLocation, setDeliveryLocation] = useState<string>(
    isZh ? "卢旺达基加利" : "Kigali, Rwanda",
  );
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [quoteSending, setQuoteSending] = useState<boolean>(false);
  const [quoteError, setQuoteError] = useState<string>("");
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");

  useEffect(() => {
    cmsClient.getProducts().then((cmsItems) => {
      if (cmsItems && cmsItems.length > 0) {
        const formattedCmsItems: ProductItem[] = cmsItems.map((c) => ({
          id: c.id,
          name: c.name,
          nameZh: c.nameZh,
          category: c.category,
          categoryZh: c.categoryZh,
          categoryKey: c.categoryKey,
          modes: c.modes,
          image: c.image,
          gallery: c.gallery || [c.image],
          tagline: c.tagline,
          taglineZh: c.taglineZh,
          description: c.description,
          descriptionZh: c.descriptionZh,
          badge: c.badge,
          badgeZh: c.badgeZh,
          specs: c.specs.map((s) => ({
            label: s.label,
            labelZh: s.labelZh || s.label,
            value: s.value,
            valueZh: s.valueZh || s.value,
          })),
          features: c.features,
          featuresZh: c.featuresZh || c.features,
        }));
        const cmsIds = new Set(formattedCmsItems.map((p) => p.id));
        const remainingStatic = PRODUCTS.filter((p) => !cmsIds.has(p.id));
        setProductList([...formattedCmsItems, ...remainingStatic]);
      }
    });

    const handleCmsUpdate = () => {
      cmsClient.getProducts().then((cmsItems) => {
        if (cmsItems && cmsItems.length > 0) {
          const formattedCmsItems: ProductItem[] = cmsItems.map((c) => ({
            id: c.id,
            name: c.name,
            nameZh: c.nameZh,
            category: c.category,
            categoryZh: c.categoryZh,
            categoryKey: c.categoryKey,
            modes: c.modes,
            image: c.image,
            gallery: c.gallery || [c.image],
            tagline: c.tagline,
            taglineZh: c.taglineZh,
            description: c.description,
            descriptionZh: c.descriptionZh,
            badge: c.badge,
            badgeZh: c.badgeZh,
            specs: c.specs.map((s) => ({
              label: s.label,
              labelZh: s.labelZh || s.label,
              value: s.value,
              valueZh: s.valueZh || s.value,
            })),
            features: c.features,
            featuresZh: c.featuresZh || c.features,
          }));
          const cmsIds = new Set(formattedCmsItems.map((p) => p.id));
          const remainingStatic = PRODUCTS.filter((p) => !cmsIds.has(p.id));
          setProductList([...formattedCmsItems, ...remainingStatic]);
        }
      });
    };

    window.addEventListener("mashariki_cms_change", handleCmsUpdate);
    return () => window.removeEventListener("mashariki_cms_change", handleCmsUpdate);
  }, []);

  // Horizontal category scroll control
  const categoryScrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = () => {
    if (categoryScrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = categoryScrollRef.current;
      setCanScrollLeft(scrollLeft > 8);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 8);
    }
  };

  useEffect(() => {
    const el = categoryScrollRef.current;
    if (!el) return;
    updateScrollButtons();
    el.addEventListener("scroll", updateScrollButtons, { passive: true });
    window.addEventListener("resize", updateScrollButtons);
    return () => {
      el.removeEventListener("scroll", updateScrollButtons);
      window.removeEventListener("resize", updateScrollButtons);
    };
  }, []);

  const handleScrollCategories = (direction: "left" | "right") => {
    if (categoryScrollRef.current) {
      const offset = direction === "left" ? -220 : 220;
      categoryScrollRef.current.scrollBy({ left: offset, behavior: "smooth" });
    }
  };

  const filteredProducts = useMemo(() => {
    return productList.filter((item) => {
      // Category filter
      if (selectedCategory !== "all" && item.categoryKey !== selectedCategory) {
        return false;
      }
      // Buy/Rent mode filter
      if (selectedMode !== "all" && !item.modes.includes(selectedMode)) {
        return false;
      }
      // Search query filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const searchCorpus = [
          item.name,
          item.nameZh,
          item.category,
          item.categoryZh,
          item.tagline,
          item.taglineZh,
          item.description,
          item.descriptionZh,
          ...item.features,
          ...item.featuresZh,
          ...item.specs.map((s) => `${s.label} ${s.labelZh} ${s.value} ${s.valueZh}`),
        ]
          .join(" ")
          .toLowerCase();

        return query
          .split(/\s+/)
          .filter(Boolean)
          .every((term) => searchCorpus.includes(term));
      }
      return true;
    });
  }, [selectedCategory, selectedMode, searchQuery, productList]);

  const handleOpenAction = (product: ProductItem, mode: "buy" | "rent") => {
    setActiveModalProduct(product);
    setModalMode(product.modes.includes("rent") ? mode : "buy");
    setFormSubmitted(false);
    setQuoteError("");
    track("product_view", product.name);
  };

  const handleQuoteRequest = async () => {
    if (!activeModalProduct || quoteSending) return;
    if (!customerName.trim() || customerPhone.trim().length < 6) {
      setQuoteError(
        isZh
          ? "请填写您的姓名和联系电话或邮箱。"
          : "Please enter your name and a phone number or email.",
      );
      return;
    }
    setQuoteSending(true);
    setQuoteError("");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: customerName,
          contact: customerPhone,
          product: activeModalProduct.name,
          details: decodeURIComponent(generateWhatsAppMessage()),
        }),
      });
      if (!res.ok) throw new Error();
      track("form_submit", `quote: ${activeModalProduct.name}`);
      setFormSubmitted(true);
    } catch {
      setQuoteError(
        isZh
          ? "抱歉，请求未能发送。请使用下方 WhatsApp 联系我们。"
          : "Sorry, your request could not be sent. Please use the WhatsApp button instead.",
      );
    } finally {
      setQuoteSending(false);
    }
  };

  const generateWhatsAppMessage = () => {
    if (!activeModalProduct) return "";
    const isRent = activeModalProduct.modes.includes("rent") && modalMode === "rent";
    const productName = isZh ? activeModalProduct.nameZh : activeModalProduct.name;
    const header = isRent
      ? isZh
        ? "🎪 活动LED大屏租赁咨询"
        : "🎪 LED SCREEN RENTAL INQUIRY"
      : isZh
        ? "🛒 正品设备直接采购咨询"
        : "🛒 HARDWARE PURCHASE ORDER INQUIRY";

    const lines = [
      isZh
        ? `您好，Mashariki Life！我想咨询以下设备：`
        : `Hello Mashariki Life! I would like to inquire about:`,
      `*${productName}*`,
      `• ${isZh ? "合作模式" : "Option"}: *${isRent ? (isZh ? "活动租赁" : "RENTAL / HIRE") : isZh ? "正品直接购买" : "DIRECT PURCHASE"}*`,
      `• ${isZh ? "数量" : "Quantity"}: *${quantity} ${isZh ? "台/套" : "unit(s)"}*`,
      isRent
        ? `• ${isZh ? "租赁周期" : "Duration"}: *${rentalDuration}*`
        : `• ${isZh ? "安装工程" : "Turnkey Installation"}: *${withInstallation ? (isZh ? "需要一站式安装调试" : "Yes, include installation") : isZh ? "仅需设备配送" : "Hardware only"}*`,
      isRent
        ? `• ${isZh ? "现场技术人员" : "On-site Technician"}: *${withTechnician ? (isZh ? "需要持证工程师现场操作" : "Yes, technician needed") : isZh ? "自主操作" : "No, self-operated"}*`
        : `• ${isZh ? "送货目的地" : "Destination"}: *${deliveryLocation}*`,
      rentalEventDate ? `• ${isZh ? "活动起始日期" : "Requested Date"}: *${rentalEventDate}*` : "",
      customerName ? `• ${isZh ? "联系人" : "Contact Name"}: *${customerName}*` : "",
      customerPhone ? `• ${isZh ? "联系电话" : "Phone"}: *${customerPhone}*` : "",
      isZh
        ? `请提供正式报价单及档期确认，非常感谢！`
        : `Please provide the official quotation and availability schedule. Thank you!`,
    ].filter(Boolean);

    return encodeURIComponent(lines.join("\n"));
  };

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      {/* HERO SECTION WITH LUXURY SCROLL MOTION */}
      <section className="relative isolate min-h-[75vh] flex items-center justify-center overflow-hidden bg-black px-4 pt-28 pb-20 sm:px-6 lg:px-8">
        {/* Parallax background image */}
        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="absolute inset-0 -z-10">
          <img
            src="/images/concert-stage.jpg"
            alt="Lighting and event staging"
            className="h-full w-full object-cover"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src =
                "/images/hq-building.jpg";
            }}
          />
          {/* Light shade: the photo stays visible, the text stays readable */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/45 to-background" />
        </motion.div>

        {/* Ambient glow orbs */}
        <div aria-hidden="true" className="hero-orb hero-orb-one opacity-30" />
        <div aria-hidden="true" className="hero-orb hero-orb-two opacity-25" />

        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald/30 bg-emerald/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-emerald-300 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-gold animate-pulse" />
            <span>
              {isZh ? "全线正品直销 & 专业大屏租赁" : "Hardware Sales & LED Screen Rentals"}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl leading-[1.08]"
          >
            {isZh ? (
              <>
                全品类绿色科技设备直售 <br className="hidden sm:inline" />
                <span className="text-gradient-gold">& 专业室内外 LED 大屏租赁</span>
              </>
            ) : (
              <>
                Direct Hardware Procurement <br className="hidden sm:inline" />
                <span className="text-gradient-gold">& Event LED Screen Rentals</span>
              </>
            )}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-zinc-300 sm:text-xl"
          >
            {isZh
              ? "Mashariki Life 提供全线正品设备直接采购（太阳能光储、商业照明、舞台灯具、智慧交通等），并专为大型演出与会议活动提供专业级室内外超高清 LED 大屏租赁服务及现场工程支持。"
              : "Direct purchase for all solar storage, lighting, and smart municipal equipment — with flexible event rental dedicated exclusively to our high-definition indoor and outdoor LED display screens."}
          </motion.p>

          {/* Quick stats or mode pill */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-zinc-300"
          >
            <span className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 backdrop-blur">
              <ShoppingBag className="h-3.5 w-3.5 text-emerald" />
              <span>{isZh ? "官方正品保障与原厂保修" : "Outright Purchase with Warranty"}</span>
            </span>
            <span className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 backdrop-blur">
              <Calendar className="h-3.5 w-3.5 text-gold" />
              <span>{isZh ? "室内外LED大屏专业活动租赁" : "LED Screen Event Rentals Only"}</span>
            </span>
            <span className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 backdrop-blur">
              <Wrench className="h-3.5 w-3.5 text-emerald" />
              <span>
                {isZh ? "卢旺达本地现场安装与技术支持" : "On-Site Technicians & Setup in Rwanda"}
              </span>
            </span>
          </motion.div>
        </div>
      </section>

      {/* STICKY INTERACTIVE CONTROL BAR (SEARCH + MODE + CATEGORIES) */}
      <section id="product-catalogue" className="sticky top-16 z-30 border-y border-border/80 bg-background/95 backdrop-blur-md transition-all shadow-sm">
        <div className="mx-auto max-w-7xl px-3 py-2.5 sm:px-6 sm:py-3 lg:px-8">
          <div className="flex flex-col gap-2.5 sm:gap-3 md:flex-row md:items-center md:justify-between">
            {/* Procurement Mode Switch: All / Buy / Rent */}
            <div className="flex items-center gap-1 rounded-2xl border border-border/80 bg-secondary/50 p-1 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setSelectedMode("all")}
                className={`flex-1 sm:flex-initial rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  selectedMode === "all"
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {isZh ? "全部选项" : "All Options"}
              </button>
              <button
                type="button"
                onClick={() => setSelectedMode("buy")}
                className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  selectedMode === "buy"
                    ? "bg-emerald text-white shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>{isZh ? "直接购买" : "Buy / Purchase"}</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedMode("rent")}
                className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  selectedMode === "rent"
                    ? "bg-gold text-black shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Calendar className="h-3.5 w-3.5" />
                <span>{isZh ? "仅看LED大屏租赁" : "Rent LED Screens"}</span>
              </button>
            </div>

            {/* Search Input & Item Counter */}
            <div className="flex items-center gap-2 flex-1 max-w-lg">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    isZh
                      ? "搜索 LED大屏、逆变器、舞台灯、储能电池..."
                      : "Search LED screens, inverters, stage lights, batteries..."
                  }
                  className="w-full rounded-xl border border-border/80 bg-secondary/40 pl-9 pr-9 py-2 text-xs text-foreground placeholder:text-muted-foreground focus:border-emerald focus:outline-none focus:ring-1 focus:ring-emerald transition"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-0.5"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {/* Results counter */}
              <div className="hidden sm:block whitespace-nowrap text-xs text-muted-foreground">
                <strong className="text-foreground">{filteredProducts.length}</strong>{" "}
                {isZh ? "款产品" : "items"}
              </div>
            </div>
          </div>

          {/* Horizontally scrollable category filters with left/right tap chevrons */}
          <div className="relative mt-2.5 flex items-center gap-1">
            {/* Scroll Left Button */}
            <button
              type="button"
              onClick={() => handleScrollCategories("left")}
              aria-label="Scroll categories left"
              disabled={!canScrollLeft}
              className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-border/70 bg-card text-foreground transition ${
                canScrollLeft
                  ? "opacity-100 hover:bg-secondary active:scale-95"
                  : "opacity-30 cursor-not-allowed"
              }`}
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>

            {/* Horizontal Categories Track */}
            <div
              ref={categoryScrollRef}
              className="flex flex-1 items-center gap-1.5 overflow-x-auto scrollbar-none touch-pan-x overscroll-x-contain scroll-smooth py-1 px-0.5 text-xs"
              style={{ WebkitOverflowScrolling: "touch" }}
            >
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 font-medium transition-all ${
                    selectedCategory === cat.id
                      ? "border border-emerald/50 bg-emerald/15 text-emerald font-semibold shadow-sm"
                      : "border border-border/60 bg-secondary/30 text-muted-foreground hover:border-border hover:text-foreground"
                  }`}
                >
                  {isZh ? cat.labelZh : cat.labelEn}
                </button>
              ))}
            </div>

            {/* Scroll Right Button */}
            <button
              type="button"
              onClick={() => handleScrollCategories("right")}
              aria-label="Scroll categories right"
              disabled={!canScrollRight}
              className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-border/70 bg-card text-foreground transition ${
                canScrollRight
                  ? "opacity-100 hover:bg-secondary active:scale-95"
                  : "opacity-30 cursor-not-allowed"
              }`}
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* MAIN PRODUCT CATALOG GRID WITH SCROLL MOTION */}
      <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Special category banner for Bathroom & Sanitary Ware */}
        {selectedCategory === "bathroom-home" && (
          <div className="mb-8 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5 text-emerald-200">
            <div className="flex items-center gap-2 font-display text-sm font-semibold text-emerald-300">
              <span className="text-base">📌</span>
              <span>
                {isZh
                  ? "卫浴源头工厂高级定制与展厅体验"
                  : "Factory-Direct Bespoke Customization & Showroom Showcase"}
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-emerald-200/90 font-medium">
              Visit our physical showroom to experience these solutions live.
            </p>
          </div>
        )}

        {filteredProducts.length === 0 ? (
          <div className="rounded-3xl border border-border/70 bg-card p-12 text-center">
            <SlidersHorizontal className="mx-auto h-12 w-12 text-muted-foreground/40" />
            <h3 className="mt-4 font-display text-xl font-semibold">
              {isZh ? "未找到匹配设备" : "No equipment found"}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              {isZh
                ? "请尝试调整搜索词、产品分类或在购买与租赁之间切换。"
                : "Try adjusting your search query, category, or switching between Buy and Rent options."}
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("all");
                setSelectedMode("all");
                setSearchQuery("");
              }}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-border px-5 py-2 text-xs font-medium transition hover:border-emerald hover:text-emerald"
            >
              {isZh ? "重置所有筛选" : "Reset All Filters"}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product, idx) => {
              const productName = isZh ? product.nameZh : product.name;
              const productTagline = isZh ? product.taglineZh : product.tagline;
              const productCategory = isZh ? product.categoryZh : product.category;
              const productBadge = isZh && product.badgeZh ? product.badgeZh : product.badge;

              return (
                <motion.article
                  key={product.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.01, margin: "120px" }}
                  transition={{
                    duration: 0.45,
                    delay: (idx % 3) * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative flex flex-col overflow-hidden rounded-3xl border border-border/70 bg-card shadow-sm transition-all duration-300 hover:border-emerald/50 hover:shadow-elegant"
                >
                  {/* Product Image Box with hover zoom & modal view button */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-secondary/30 dark:bg-zinc-950 border-b border-border/40">
                    <motion.img
                      src={product.image}
                      alt={productName}
                      loading="lazy"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.4 }}
                      onClick={() => setViewer({ product, index: 0 })}
                      className="h-full w-full cursor-zoom-in object-contain p-2 transition-transform duration-500"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src =
                          "/images/hq-building.jpg";
                      }}
                    />

                    {/* Gradient bottom shadow */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-card to-transparent" />

                    {/* Top badges */}
                    <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                      {productBadge && (
                        <span className="rounded-full bg-emerald px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-black shadow-md">
                          {productBadge}
                        </span>
                      )}
                      <span className="rounded-full bg-card/90 dark:bg-black/60 px-2.5 py-0.5 text-[10px] font-medium tracking-wide text-foreground/80 dark:text-zinc-300 backdrop-blur-md border border-border/60 shadow-sm">
                        {productCategory}
                      </span>
                    </div>

                    {/* Zoom button */}
                    <button
                      type="button"
                      onClick={() => setViewer({ product, index: 0 })}
                      aria-label={
                        isZh ? `查看 ${productName} 的图片与详情` : `View photos and details of ${productName}`
                      }
                      className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full border border-border/60 bg-card/90 dark:bg-black/60 text-foreground dark:text-white transition sm:opacity-0 sm:group-hover:opacity-100 hover:bg-card dark:hover:bg-black/90 shadow-sm"
                    >
                      <ZoomIn className="h-4 w-4" />
                    </button>

                    {/* Photo count: more photos open in the viewer */}
                    {(product.gallery?.length ?? 0) > 1 && (
                      <button
                        type="button"
                        onClick={() => setViewer({ product, index: 0 })}
                        className="absolute left-3 bottom-3 rounded-md border border-border/60 bg-card/90 dark:bg-black/60 px-2 py-0.5 text-[11px] font-semibold text-foreground dark:text-white backdrop-blur shadow-sm"
                      >
                        {isZh
                          ? `${product.gallery!.length} 张图片`
                          : `${product.gallery!.length} photos`}
                      </button>
                    )}

                    {/* Available modes indicator */}
                    <div className="absolute right-3 bottom-3 flex items-center gap-1.5 text-[11px] font-semibold">
                      {product.modes.includes("rent") ? (
                        <>
                          <span className="rounded-md bg-emerald/20 border border-emerald/40 px-2 py-0.5 text-emerald-300 backdrop-blur">
                            {isZh ? "可购买" : "Buy"}
                          </span>
                          <span className="rounded-md bg-gold/20 border border-gold/40 px-2 py-0.5 text-amber-200 backdrop-blur">
                            {isZh ? "可租赁" : "Rent"}
                          </span>
                        </>
                      ) : (
                        <span className="rounded-md bg-emerald/20 border border-emerald/40 px-2 py-0.5 text-emerald-300 backdrop-blur">
                          {isZh ? "仅供直售" : "Direct Sale"}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Content info */}
                  <div className="flex flex-1 flex-col p-6">
                    <h2 className="font-display text-lg font-semibold leading-snug tracking-tight text-foreground group-hover:text-emerald transition-colors">
                      <Link
                        to="/products/$productId"
                        params={{ productId: product.id }}
                        className="hover:underline focus-visible:underline focus-visible:outline-none"
                      >
                        {productName}
                      </Link>
                    </h2>
                    <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
                      {productTagline}
                    </p>

                    {/* Key Specifications Grid */}
                    <div className="mt-4 grid grid-cols-2 gap-2 rounded-2xl border border-border/50 bg-secondary/20 p-3 text-[11px]">
                      {product.specs.slice(0, 4).map((spec) => (
                        <div key={spec.label} className="truncate">
                          <span className="text-muted-foreground">
                            {isZh ? spec.labelZh : spec.label}:{" "}
                          </span>
                          <strong className="text-foreground font-medium">
                            {isZh ? spec.valueZh : spec.value}
                          </strong>
                        </div>
                      ))}
                    </div>

                    {/* Showroom Visit Call-to-Action (replaces prices) */}
                    <div className="mt-4 flex items-center gap-2.5 rounded-2xl border border-emerald/30 bg-emerald/10 px-3.5 py-2.5 text-xs">
                      <Sparkles className="h-4 w-4 shrink-0 text-gold" />
                      <p className="text-[11px] font-medium leading-relaxed text-emerald-200">
                        {isZh
                          ? "欢迎亲临我们的实体展厅，现场体验全套高品质工程解决方案。"
                          : "Visit our physical showroom to experience these solutions live."}
                      </p>
                    </div>

                    {/* Action buttons */}
                    <div className="mt-5 pt-2">
                      {product.modes.includes("rent") ? (
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => handleOpenAction(product, "buy")}
                            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border/80 bg-secondary/50 px-3 py-2.5 text-xs font-semibold text-foreground transition hover:border-emerald hover:bg-emerald/10 hover:text-emerald"
                          >
                            <ShoppingBag className="h-3.5 w-3.5" />
                            <span>{isZh ? "购买询价" : "Buy Quote"}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleOpenAction(product, "rent")}
                            className="inline-flex items-center justify-center gap-1.5 rounded-xl gradient-emerald px-3 py-2.5 text-xs font-semibold text-primary-foreground shadow-sm transition hover:brightness-110"
                          >
                            <Calendar className="h-3.5 w-3.5" />
                            <span>{isZh ? "大屏租赁" : "Rent Screen"}</span>
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleOpenAction(product, "buy")}
                          className="w-full inline-flex items-center justify-center gap-2 rounded-xl gradient-emerald px-4 py-2.5 text-xs font-semibold text-primary-foreground shadow-sm transition hover:brightness-110 active:scale-98"
                        >
                          <ShoppingBag className="h-3.5 w-3.5" />
                          <span>
                            {isZh ? "直接购买 / 索取报价" : "Direct Purchase / Request Quote"}
                          </span>
                        </button>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </main>

      {/* WHY BUY OR RENT FROM MASHARIKI SECTION */}
      <Section className="border-t border-border/60 bg-secondary/20">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow={isZh ? "一站式采购与租赁" : "Turnkey Procurement"}
            title={
              isZh
                ? "为何选择 Mashariki 进行设备采购与舞美租赁"
                : "Why Choose Mashariki for Equipment & Staging"
            }
            subtitle={
              isZh
                ? "全生命周期工程技术保障、厂家官方授权分销、立足卢旺达辐射东非的高效响应。"
                : "Full-lifecycle engineering support, authorized factory distribution, and rapid deployment across East Africa."
            }
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-emerald/10 text-emerald">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-base font-semibold">
                {isZh ? "原厂授权质保" : "Authorized Warranties"}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {isZh
                  ? "所有采购硬件均享有原厂正规质保（太阳能组件最长25年，逆变器与显示屏最长5年）。"
                  : "All purchased hardware carries direct factory warranties (up to 25 years for solar modules and 5 years for inverters & displays)."}
              </p>
            </div>

            <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-gold/10 text-gold">
                <Wrench className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-base font-semibold">
                {isZh ? "大屏现场工程师" : "On-Site Engineers"}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {isZh
                  ? "每场 LED 显示大屏活动租赁均配备资深音视频与结构工程师，负责搭建、色彩校准与现场控台操作。"
                  : "Every LED display screen rental includes licensed video and structural engineers on deck to handle rigging, color calibration, and live operation."}
              </p>
            </div>

            <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-emerald/10 text-emerald">
                <Truck className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-base font-semibold">
                {isZh ? "东非区域快速物流" : "Rapid Regional Fleet"}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {isZh
                  ? "从基加利中心仓库直达卢旺达、乌干达、肯尼亚、坦桑尼亚、布隆迪及刚果金东部各项目地。"
                  : "Direct logistics from our Kigali warehouse hub to project sites across Rwanda, Uganda, Kenya, Tanzania, Burundi, and eastern DRC."}
              </p>
            </div>

            <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-gold/10 text-gold">
                <Zap className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-base font-semibold">
                {isZh ? "深度定制化工程包" : "Custom Packages"}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {isZh
                  ? "从大型体育场音乐节到微电网太阳能离网供电，我们根据您的预算量身定制工程物料清单。"
                  : "Need a full stadium festival package or hybrid solar mini-grid? We engineer custom bills of materials tailored to your budget."}
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* INTERACTIVE BUY / RENT ORDER MODAL */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {activeModalProduct && (
              <div
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 overflow-y-auto"
                onClick={() => setActiveModalProduct(null)}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 20 }}
                  transition={{ duration: 0.25 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative flex w-full max-w-2xl max-h-[90vh] flex-col overflow-y-auto rounded-3xl border border-border bg-card shadow-2xl"
                >
                  {/* Modal header */}
                  <div className="flex items-center justify-between border-b border-border/70 p-5 sm:p-6 bg-secondary/30">
                    <div className="flex items-center gap-3">
                      <div className="grid h-10 w-10 place-items-center rounded-xl bg-emerald/10 text-emerald">
                        {modalMode === "rent" ? (
                          <Calendar className="h-5 w-5" />
                        ) : (
                          <ShoppingBag className="h-5 w-5" />
                        )}
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-semibold leading-tight text-foreground">
                          {modalMode === "rent"
                            ? isZh
                              ? "活动与工程项目租赁"
                              : "Event & Project Rental"
                            : isZh
                              ? "直接采购报价"
                              : "Purchase Quotation"}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {isZh ? activeModalProduct.categoryZh : activeModalProduct.category} •{" "}
                          {isZh ? activeModalProduct.nameZh : activeModalProduct.name}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveModalProduct(null)}
                      className="grid h-8 w-8 place-items-center rounded-full border border-border/60 text-muted-foreground hover:bg-secondary hover:text-foreground transition"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Mode switch inside modal - only for products supporting rent */}
                  {activeModalProduct.modes.includes("rent") &&
                  activeModalProduct.modes.includes("buy") ? (
                    <div className="flex border-b border-border/70 bg-secondary/20 p-2">
                      <button
                        type="button"
                        onClick={() => setModalMode("buy")}
                        className={`flex-1 rounded-xl py-2 text-xs font-semibold transition ${
                          modalMode === "buy"
                            ? "bg-primary text-primary-foreground shadow-sm"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {isZh ? "🛒 设备直接采购" : "🛒 Outright Purchase"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setModalMode("rent")}
                        className={`flex-1 rounded-xl py-2 text-xs font-semibold transition ${
                          modalMode === "rent"
                            ? "bg-gold text-black shadow-sm"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {isZh ? "🎪 活动舞台租赁" : "🎪 Rent for Events"}
                      </button>
                    </div>
                  ) : (
                    <div className="border-b border-border/70 bg-secondary/20 px-5 py-2.5 flex items-center justify-between text-xs">
                      <span className="font-semibold text-foreground flex items-center gap-1.5">
                        <ShoppingBag className="h-3.5 w-3.5 text-emerald" />
                        <span>{isZh ? "官方直销正品采购" : "Official Direct Purchase"}</span>
                      </span>
                      <span className="rounded-full bg-emerald/10 border border-emerald/30 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-400">
                        {isZh ? "仅供直售 • 不支持租赁" : "Direct Purchase Only"}
                      </span>
                    </div>
                  )}

                  {/* Modal Body */}
                  <div className="overflow-y-auto p-5 sm:p-6 space-y-6">
                    {/* Product mini summary */}
                    <div className="flex gap-4 rounded-2xl border border-border/60 bg-secondary/30 p-3 sm:p-4 items-center">
                      <img
                        src={activeModalProduct.image}
                        alt=""
                        className="h-16 w-16 rounded-xl object-contain bg-zinc-950 p-1 shrink-0"
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).src =
                            "/images/hq-building.jpg";
                        }}
                      />
                      <div className="flex-1 min-w-0 text-xs">
                        <strong className="block font-medium text-foreground truncate">
                          {isZh ? activeModalProduct.nameZh : activeModalProduct.name}
                        </strong>
                        <span className="text-muted-foreground block text-[11px] mt-0.5">
                          {isZh ? activeModalProduct.taglineZh : activeModalProduct.tagline}
                        </span>
                        <div className="mt-2 flex items-center gap-2 rounded-xl border border-emerald/30 bg-emerald/10 p-2 text-[11px] text-emerald-200 font-medium leading-relaxed">
                          <Sparkles className="h-3.5 w-3.5 shrink-0 text-gold" />
                          <span>
                            {isZh
                              ? "欢迎亲临我们的实体展厅，现场体验全套高品质工程解决方案。"
                              : "Visit our physical showroom to experience these solutions live."}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Form fields based on mode */}
                    {modalMode === "rent" && activeModalProduct.modes.includes("rent") ? (
                      <div className="space-y-4 text-xs">
                        <div>
                          <label className="block font-medium text-foreground mb-1">
                            {isZh ? "租赁周期：" : "Rental Duration:"}
                          </label>
                          <select
                            value={rentalDuration}
                            onChange={(e) => setRentalDuration(e.target.value)}
                            className="w-full rounded-xl border border-border bg-secondary/50 px-3 py-2 text-xs text-foreground focus:border-emerald focus:outline-none"
                          >
                            <option value="1-day">
                              {isZh ? "1 天 (单场演出/会议)" : "1 Day (Single Event / Concert)"}
                            </option>
                            <option value="weekend-3days">
                              {isZh ? "周末通票 (3 天)" : "Weekend Pass (3 Days)"}
                            </option>
                            <option value="1-week">
                              {isZh ? "1 周 (节日庆典/展会)" : "1 Week (Festival / Exhibition)"}
                            </option>
                            <option value="1-month">
                              {isZh
                                ? "1 个月 (工程临时/季节性)"
                                : "1 Month (Construction / Seasonal Run)"}
                            </option>
                            <option value="custom">
                              {isZh ? "长期定制租赁" : "Custom Long-Term Lease"}
                            </option>
                          </select>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block font-medium text-foreground mb-1">
                              {isZh ? "预估数量：" : "Estimated Units:"}
                            </label>
                            <input
                              type="number"
                              min="1"
                              max="500"
                              value={quantity}
                              onChange={(e) =>
                                setQuantity(Math.max(1, parseInt(e.target.value) || 1))
                              }
                              className="w-full rounded-xl border border-border bg-secondary/50 px-3 py-2 text-xs text-foreground focus:border-emerald focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block font-medium text-foreground mb-1">
                              {isZh ? "活动起始日期：" : "Event Start Date:"}
                            </label>
                            <input
                              type="date"
                              value={rentalEventDate}
                              onChange={(e) => setRentalEventDate(e.target.value)}
                              className="w-full rounded-xl border border-border bg-secondary/50 px-3 py-2 text-xs text-foreground focus:border-emerald focus:outline-none"
                            />
                          </div>
                        </div>

                        {/* Rental add-ons checkboxes */}
                        <div className="space-y-2 pt-2">
                          <label className="flex items-center gap-2 cursor-pointer text-xs">
                            <input
                              type="checkbox"
                              checked={withTechnician}
                              onChange={(e) => setWithTechnician(e.target.checked)}
                              className="h-4 w-4 rounded border-border text-emerald focus:ring-emerald"
                            />
                            <span>
                              {isZh
                                ? "包含现场持证音响/灯光技术人员全程操作"
                                : "Include on-site certified technician & show operator"}
                            </span>
                          </label>
                          <label className="flex items-center gap-2 cursor-pointer text-xs">
                            <input
                              type="checkbox"
                              defaultChecked
                              className="h-4 w-4 rounded border-border text-emerald focus:ring-emerald"
                            />
                            <span>
                              {isZh
                                ? "包含物流配送、桁架搭建与活动后撤场服务"
                                : "Include delivery, rigging truss, and safe post-event teardown"}
                            </span>
                          </label>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4 text-xs">
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block font-medium text-foreground mb-1">
                              {isZh ? "采购数量：" : "Quantity Needed:"}
                            </label>
                            <input
                              type="number"
                              min="1"
                              max="1000"
                              value={quantity}
                              onChange={(e) =>
                                setQuantity(Math.max(1, parseInt(e.target.value) || 1))
                              }
                              className="w-full rounded-xl border border-border bg-secondary/50 px-3 py-2 text-xs text-foreground focus:border-emerald focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block font-medium text-foreground mb-1">
                              {isZh ? "配送目的地：" : "Delivery Region:"}
                            </label>
                            <input
                              type="text"
                              value={deliveryLocation}
                              onChange={(e) => setDeliveryLocation(e.target.value)}
                              placeholder={
                                isZh
                                  ? "例如：基加利、坎帕拉、内罗毕..."
                                  : "e.g. Kigali, Gisenyi, Kampala..."
                              }
                              className="w-full rounded-xl border border-border bg-secondary/50 px-3 py-2 text-xs text-foreground focus:border-emerald focus:outline-none"
                            />
                          </div>
                        </div>

                        <div className="space-y-2 pt-2">
                          <label className="flex items-center gap-2 cursor-pointer text-xs">
                            <input
                              type="checkbox"
                              checked={withInstallation}
                              onChange={(e) => setWithInstallation(e.target.checked)}
                              className="h-4 w-4 rounded border-border text-emerald focus:ring-emerald"
                            />
                            <span>
                              {isZh
                                ? "包含一站式专业工程安装与通电调试"
                                : "Include turnkey engineering installation & commissioning"}
                            </span>
                          </label>
                        </div>
                      </div>
                    )}

                    {/* Customer quick contact input */}
                    <div className="border-t border-border/60 pt-4 space-y-3 text-xs">
                      <span className="block font-semibold text-foreground">
                        {isZh ? "您的联系方式：" : "Your Contact Details:"}
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          placeholder={isZh ? "您的姓名或公司名称" : "Your Full Name or Company"}
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          className="w-full rounded-xl border border-border bg-secondary/50 px-3 py-2 text-xs text-foreground focus:border-emerald focus:outline-none"
                        />
                        <input
                          type="text"
                          placeholder={
                            isZh
                              ? "联系电话 / 微信 / WhatsApp (+250...)"
                              : "Phone / WhatsApp (+250...)"
                          }
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          className="w-full rounded-xl border border-border bg-secondary/50 px-3 py-2 text-xs text-foreground focus:border-emerald focus:outline-none"
                        />
                      </div>
                    </div>

                    {formSubmitted ? (
                      <div className="rounded-2xl border border-emerald/50 bg-emerald/10 p-4 text-center text-xs text-emerald-300">
                        <CheckCircle2 className="mx-auto h-6 w-6 text-emerald mb-2" />
                        <p className="font-semibold">
                          {isZh ? "已收到您的报价请求！" : "Quote Request Received!"}
                        </p>
                        <p className="mt-1 text-muted-foreground">
                          {isZh
                            ? "我们的商务工程团队将在2个工作小时内与您联系，您也可以直接通过下方 WhatsApp 即时沟通。"
                            : "Our commercial engineering team will respond within 2 business hours. You can also connect instantly via WhatsApp below."}
                        </p>
                      </div>
                    ) : null}
                    {quoteError && <p className="text-xs text-red-400">{quoteError}</p>}
                  </div>

                  {/* Modal Footer with Actions */}
                  <div className="border-t border-border/70 p-5 bg-secondary/30 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={handleQuoteRequest}
                      disabled={quoteSending || formSubmitted}
                      className="rounded-xl border border-border bg-secondary px-4 py-2.5 text-xs font-semibold text-foreground hover:bg-secondary/80 transition disabled:opacity-60"
                    >
                      {isZh ? "提交并索取邮件报价" : "Save & Request Email Quote"}
                    </button>

                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${generateWhatsAppMessage()}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => track("whatsapp_click", activeModalProduct.name)}
                      className="inline-flex items-center gap-2 rounded-xl gradient-emerald px-5 py-2.5 text-xs font-semibold text-primary-foreground shadow-sm hover:brightness-110 transition"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      <span>{isZh ? "通过 WhatsApp 即时咨询" : "Instant Inquiry on WhatsApp"}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body,
        )}

      {/* FULLSCREEN IMAGE ZOOM MODAL */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {viewer && (
              <div
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 sm:p-6"
                role="dialog"
                aria-modal="true"
                aria-label={isZh ? viewer.product.nameZh : viewer.product.name}
                onClick={() => setViewer(null)}
              >
                <button
                  type="button"
                  onClick={() => setViewer(null)}
                  aria-label={isZh ? "关闭" : "Close"}
                  className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-black/60 text-white transition hover:bg-white/20 sm:right-6 sm:top-6"
                >
                  <X className="h-5 w-5" />
                </button>
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  onClick={(e) => e.stopPropagation()}
                  className="flex max-h-[92vh] w-full max-w-6xl flex-col overflow-y-auto rounded-3xl border border-border bg-card shadow-2xl md:flex-row md:overflow-hidden"
                >
                  {/* Photos */}
                  <div className="flex flex-col bg-zinc-950 md:w-3/5">
                    <div className="relative flex min-h-[38vh] flex-1 items-center justify-center p-3 md:min-h-0">
                      <img
                        src={viewerImages[viewer.index]}
                        alt={isZh ? viewer.product.nameZh : viewer.product.name}
                        className="max-h-[52vh] w-full object-contain md:max-h-[76vh]"
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).src = "/images/hq-building.jpg";
                        }}
                      />
                      {viewerCount > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              setViewer({
                                ...viewer,
                                index: (viewer.index - 1 + viewerCount) % viewerCount,
                              })
                            }
                            aria-label={isZh ? "上一张" : "Previous photo"}
                            className="absolute left-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/70 text-white transition hover:bg-white/20"
                          >
                            <ChevronLeft className="h-5 w-5" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setViewer({ ...viewer, index: (viewer.index + 1) % viewerCount })
                            }
                            aria-label={isZh ? "下一张" : "Next photo"}
                            className="absolute right-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/70 text-white transition hover:bg-white/20"
                          >
                            <ChevronRight className="h-5 w-5" />
                          </button>
                        </>
                      )}
                    </div>
                    {viewerCount > 1 && (
                      <div className="flex gap-2 overflow-x-auto border-t border-white/10 p-3">
                        {viewerImages.map((src, i) => (
                          <button
                            key={src}
                            type="button"
                            onClick={() => setViewer({ ...viewer, index: i })}
                            aria-label={isZh ? `第 ${i + 1} 张图片` : `Photo ${i + 1}`}
                            className={`h-14 w-16 shrink-0 overflow-hidden rounded-lg border transition ${
                              i === viewer.index
                                ? "border-emerald ring-2 ring-emerald/50"
                                : "border-white/20 opacity-60 hover:opacity-100"
                            }`}
                          >
                            <img src={src} alt="" className="h-full w-full object-cover" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Details */}
                  <div className="p-5 text-sm sm:p-7 md:w-2/5 md:overflow-y-auto">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald">
                      {isZh ? viewer.product.categoryZh : viewer.product.category}
                    </p>
                    <h2 className="mt-2 font-display text-xl font-semibold leading-snug text-foreground sm:text-2xl">
                      {isZh ? viewer.product.nameZh : viewer.product.name}
                    </h2>
                    <p className="mt-2 text-xs text-muted-foreground">
                      {isZh ? viewer.product.taglineZh : viewer.product.tagline}
                    </p>
                    <p className="mt-4 leading-relaxed text-foreground/90">
                      {isZh ? viewer.product.descriptionZh : viewer.product.description}
                    </p>

                    <dl className="mt-5 divide-y divide-border/60 rounded-2xl border border-border/60 text-xs">
                      {viewer.product.specs.map((spec) => (
                        <div key={spec.label} className="grid grid-cols-[38%_1fr] gap-3 px-3 py-2">
                          <dt className="text-muted-foreground">
                            {isZh ? spec.labelZh : spec.label}
                          </dt>
                          <dd className="font-medium text-foreground">
                            {isZh ? spec.valueZh : spec.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <ul className="mt-5 space-y-1.5 text-xs text-foreground/90">
                      {(isZh ? viewer.product.featuresZh : viewer.product.features).map((f) => (
                        <li key={f} className="flex gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={() => {
                        const product = viewer.product;
                        setViewer(null);
                        handleOpenAction(product, "buy");
                      }}
                      className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl gradient-emerald px-4 py-2.5 text-xs font-semibold text-primary-foreground shadow-sm transition hover:brightness-110"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      <span>{isZh ? "索取报价" : "Request a Quote"}</span>
                    </button>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </div>
  );
}
