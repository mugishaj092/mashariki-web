"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Building2,
  ChevronDown,
  ChevronUp,
  Globe,
  Link2,
  MessageCircle,
  MonitorPlay,
  Moon,
  Newspaper,
  Search,
  Sun,
  X,
  type LucideIcon,
} from "lucide-react";
import newsImage from "@/assets/images/hero/led-facade.webp";
import { track } from "@/lib/analytics";
import { WHATSAPP_URL } from "@/lib/hero";
import { SHOWROOM } from "@/lib/home-content";
import { useI18n, type Language } from "@/lib/i18n/i18n";
import { setMenuOpen, useOverHero, useTheme } from "@/lib/ui-state";
import { SearchOverlay } from "./SearchOverlay";
import { SiteImage } from "@/components/site/SiteImage";

const PRIMARY_LINKS = [
  { to: "/solutions", key: "nav.solutions" },
  { to: "/projects", key: "nav.projects" },
  { to: "/products", key: "nav.products" },
  { to: "/about", key: "nav.about" },
] as const;

const MOBILE_LINKS = [
  { to: "/led-displays", key: "nav.led" },
  ...PRIMARY_LINKS,
  { to: "/contact", key: "nav.contact" },
] as const;

const MOBILE_CARDS = [
  { to: "/companies", icon: Building2, title: "nav.companies", text: "navMenu.companiesShort" },
  { to: "/partners", icon: Link2, title: "nav.partners", text: "navMenu.partnersShort" },
  { to: "/news", icon: Newspaper, title: "nav.news", text: "navMenu.newsShort" },
  { to: "/careers", icon: Briefcase, title: "nav.careers", text: "navMenu.careersShort" },
] as const;

const LANGUAGES: { code: Language; name: string }[] = [
  { code: "en", name: "English" },
  { code: "zh", name: "中文" },
];

const PANEL_WIDTH = 752;
const GLASS = "border border-hero-fg/[0.12] bg-hero-bg/45 backdrop-blur-xl";
const ROUND_BRAND =
  "grid place-items-center rounded-full border border-white/[0.22] bg-[linear-gradient(135deg,#005a2c,#003a19)] text-white shadow-[inset_0_1px_0_rgba(255,255,255,.18),0_6px_16px_rgba(0,90,44,.55)]";
const BRAND_PILL =
  "rounded-full border border-white/[0.16] bg-[linear-gradient(90deg,#005a2c,#003a19)] text-white font-semibold transition hover:brightness-110 active:scale-[.97]";
const ICON_BUTTON = "grid h-9 w-9 place-items-center rounded-full transition hover:bg-hero-fg/10";
const MEGA_CARD = "rounded-[18px] border border-hero-fg/[0.09] transition hover:bg-hero-fg/[0.08]";

export function Header() {
  const { language, setLanguage, t } = useI18n();
  const { isLight, toggle: toggleTheme } = useTheme();
  // Transparent only at the very top, so hero text never scrolls behind the logo.
  const overHero = useOverHero(8);
  const overLed = useOverHero(8, "/led-displays");
  // In light mode the navbar turns light once it has a background of its own.
  const surface = overHero || overLed ? "" : "nav-surface";
  // The contact, products and about pages also run under the navbar, but keep the theme's text colours.
  const overContact = useOverHero(8, "/contact");
  const overProducts = useOverHero(8, "/products");
  const overAbout = useOverHero(8, "/about");
  const atTop = overHero || overLed || overContact || overProducts || overAbout;
  const pathname = usePathname();
  const isActive = (to: string) =>
    to === "/" ? pathname === "/" : pathname === to || pathname.startsWith(`${to}/`);
  const [menu, setMenu] = useState(false);
  const [more, setMore] = useState(false);
  const [lang, setLang] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [panelLeft, setPanelLeft] = useState(0);
  const moreRef = useRef<HTMLButtonElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMenu(false);
    setMore(false);
    setLang(false);
  }, [pathname]);

  useEffect(() => {
    setMenuOpen(menu || more || lang || searchOpen);
  }, [menu, more, lang, searchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMore(false);
      setLang(false);
    };
    const onPointer = (e: PointerEvent) => {
      if (!(e.target as Element).closest("[data-language-menu]")) setLang(false);
    };
    // Each menu belongs to one layout only.
    const desktop = window.matchMedia("(min-width: 1280px)");
    const onLayout = () => {
      setMenu(false);
      setMore(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    desktop.addEventListener("change", onLayout);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      desktop.removeEventListener("change", onLayout);
    };
  }, []);

  // Centre the panel under "More" without leaving the container.
  const toggleMore = () => {
    const button = moreRef.current?.getBoundingClientRect();
    const row = rowRef.current?.getBoundingClientRect();
    if (button && row) {
      const centre = button.left + button.width / 2 - row.left;
      setPanelLeft(Math.min(Math.max(centre - PANEL_WIDTH / 2, 0), row.width - PANEL_WIDTH));
    }
    setMore((value) => !value);
  };

  const brand = (mobile: boolean) => (
    <Link
      href="/"
      onClick={() => setMenu(false)}
      className={`flex shrink-0 items-center ${mobile ? "gap-2.5" : "gap-3"}`}
    >
      <span className="relative shrink-0">
        <span
          className={`grid shrink-0 place-items-center overflow-hidden rounded-full bg-white shadow-[0_6px_18px_rgba(0,0,0,.25)] ${
            mobile ? "h-11 w-11" : "h-12 w-12"
          }`}
        >
          <SiteImage
            sizes="48px"
            priority
            src="/brand-logo.png"
            alt=""
            className="h-full w-full object-contain"
          />
        </span>
        {/* Christmas hat, placed as on the hero logo. */}
        <SiteImage
          sizes="48px"
          priority
          src="/christmas/santa-hat.webp"
          alt=""
          className="pointer-events-none absolute left-[39%] top-[-21%] w-[88%] max-w-none origin-[11%_100%] -rotate-6 drop-shadow-[0_2px_3px_rgba(0,0,0,.35)]"
        />
      </span>
      <span
        className={`whitespace-nowrap font-semibold tracking-[-0.2px] ${mobile ? "text-base" : "text-[17px]"}`}
      >
        Mashariki <span className="text-[#f0932b]">Life</span>
      </span>
    </Link>
  );

  const languageMenu = (
    <div data-language-menu className="relative">
      <button
        type="button"
        onClick={() => setLang((value) => !value)}
        aria-label={t("navMenu.language")}
        aria-expanded={lang}
        className="flex h-9 items-center gap-1.5 rounded-full px-2.5 text-[13px] font-semibold transition hover:bg-hero-fg/10"
      >
        <Globe className="hidden h-3.5 w-3.5 xl:block" />
        {language === "zh" ? "中文" : "EN"}
        <ChevronDown className="h-3 w-3 opacity-70" />
      </button>
      {lang && (
        <div className="absolute right-0 top-full mt-2 w-32 rounded-2xl border border-hero-fg/[0.12] bg-hero-bg/95 p-1.5 backdrop-blur-xl">
          {LANGUAGES.map((item) => (
            <button
              key={item.code}
              type="button"
              onClick={() => {
                setLanguage(item.code);
                setLang(false);
              }}
              aria-current={language === item.code}
              className={`block w-full rounded-xl px-3 py-2 text-left text-xs font-medium hover:bg-hero-fg/10 ${
                language === item.code ? "bg-hero-fg/10" : "text-hero-fg/80"
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );

  const themeLabel = isLight ? t("navMenu.darkMode") : t("navMenu.lightMode");
  const ThemeIcon = isLight ? Moon : Sun;

  return (
    <>
      <header className={`hero-ui ${surface} fixed inset-x-0 top-0 z-50 text-hero-fg`}>
        {more && (
          <div
            aria-hidden="true"
            onClick={() => setMore(false)}
            className="fixed inset-0 hidden bg-[rgba(11,21,18,.5)] xl:block"
          />
        )}
        {/* Solid bar once the hero is gone. Kept separate so it cannot clip the scrim. */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-hero-bg/20 backdrop-blur-[6px] transition-opacity duration-300 ${
            atTop ? "opacity-0" : "opacity-100"
          }`}
        />

        {/* Desktop */}
        <div
          ref={rowRef}
          className={`relative mx-auto hidden w-[min(1200px,100%-48px)] xl:block ${
            atTop ? "pt-4" : ""
          }`}
        >
          <div className={`flex items-center justify-between ${atTop ? "h-[72px]" : "h-16"}`}>
            {brand(false)}
            <nav
              aria-label={t("navMenu.primary")}
              className={`flex items-center gap-0.5 whitespace-nowrap rounded-full px-1.5 py-[5px] ${GLASS}`}
            >
              {PRIMARY_LINKS.map((link) => (
                <Link
                  key={link.to}
                  href={link.to}
                  aria-current={isActive(link.to) ? "page" : undefined}
                  className={`rounded-full px-3.5 py-[9px] text-sm font-medium leading-[18px] transition hover:bg-hero-fg/[0.08] hover:text-hero-fg ${
                    isActive(link.to) ? "bg-hero-fg/[0.08] text-hero-fg" : "text-hero-fg/[0.82]"
                  }`}
                >
                  {t(link.key)}
                </Link>
              ))}
              <button
                ref={moreRef}
                type="button"
                onClick={toggleMore}
                aria-expanded={more}
                aria-controls="more-menu"
                className={`flex items-center gap-1.5 rounded-full border-[1.5px] px-3.5 py-[7.5px] text-sm font-medium leading-[18px] transition ${
                  more
                    ? "border-hero-fg/85 bg-hero-fg/[0.08] text-hero-fg"
                    : "border-transparent text-hero-fg/[0.82] hover:bg-hero-fg/[0.08] hover:text-hero-fg"
                }`}
              >
                {t("nav.more")}
                {more ? (
                  <ChevronUp className="h-3.5 w-3.5" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" />
                )}
              </button>
            </nav>
            <div className="flex items-center gap-2.5">
              <Link
                href="/contact"
                className={`whitespace-nowrap px-5 py-[11px] text-sm leading-[18px] ${BRAND_PILL}`}
              >
                {t("navMenu.contactUs")}
              </Link>
              <div className={`flex items-center gap-0.5 rounded-full p-1 ${GLASS}`}>
                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  aria-label={t("navMenu.search")}
                  className={ICON_BUTTON}
                >
                  <Search className="h-4 w-4" />
                </button>
                <span aria-hidden="true" className="h-[18px] w-px bg-hero-fg/[0.12]" />
                {languageMenu}
                <span aria-hidden="true" className="h-[18px] w-px bg-hero-fg/[0.12]" />
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={themeLabel}
                  className={ICON_BUTTON}
                >
                  <ThemeIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <AnimatePresence>
            {more && (
              <motion.div
                id="more-menu"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                style={{ left: panelLeft, top: atTop ? 98 : 66, width: PANEL_WIDTH }}
                className="absolute rounded-[24px] border border-hero-fg/[0.12] bg-hero-bg/[.86] px-3 pb-3.5 pt-3 shadow-[0_30px_60px_rgba(0,0,0,.5)] backdrop-blur-[32px]"
              >
                <div className="grid grid-cols-[222px_222px_1fr] gap-3">
                  <Link href="/companies" className={`${MEGA_CARD} block bg-hero-fg/[0.04] p-3`}>
                    <span className="flex h-[124px] flex-col items-start justify-center gap-1.5 rounded-[14px] border border-hero-fg/[0.08] bg-[linear-gradient(135deg,rgba(0,90,44,.35),rgba(0,58,25,.05))] px-3">
                      <Chip color="#2e9e44" label="Thinda" />
                      <Chip color="#f0932b" label="Thinko" className="ml-4" />
                      <Chip color="#f4c430" label="Mashariki Groove" className="ml-8" />
                    </span>
                    <CardText title={t("nav.companies")} text={t("navMenu.companiesText")} />
                  </Link>
                  <Link href="/news" className={`${MEGA_CARD} block bg-hero-fg/[0.04] p-3`}>
                    <span className="relative block h-[124px] overflow-hidden rounded-[14px]">
                      <SiteImage
                        sizes="320px"
                        src={newsImage.src}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute inset-0 bg-gradient-to-t from-[rgba(11,21,18,.6)] to-transparent" />
                      <span className="absolute left-2.5 top-2.5 rounded-md bg-[#005a2c] text-white px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider">
                        {t("navMenu.newsTag")}
                      </span>
                    </span>
                    <CardText title={t("nav.news")} text={t("navMenu.newsText")} />
                  </Link>
                  <div className="grid grid-rows-3 gap-2.5">
                    <ListItem
                      to="/led-displays"
                      icon={MonitorPlay}
                      title={t("nav.led")}
                      text={t("navMenu.ledText")}
                    />
                    <ListItem
                      to="/partners"
                      icon={Link2}
                      title={t("nav.partners")}
                      text={t("navMenu.partnersText")}
                    />
                    <ListItem
                      to="/careers"
                      icon={Briefcase}
                      title={t("nav.careers")}
                      text={t("navMenu.careersText")}
                    />
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-hero-fg/10 px-2 pt-3 text-[13px] font-medium">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => track("whatsapp_click", "more menu")}
                    className="flex items-center gap-2 hover:underline"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#25d366]" />
                    {t("navMenu.whatsapp")}
                  </a>
                  <a
                    href={SHOWROOM.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 font-semibold hover:underline"
                  >
                    {t("navMenu.showroom")}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Phones and tablets */}
        <div
          className={`relative flex items-center justify-between gap-2 px-5 xl:hidden ${
            atTop ? "mt-11 h-[60px]" : "h-16"
          }`}
        >
          {brand(true)}
          <div className={`flex items-center gap-1 rounded-full p-1 ${GLASS}`}>
            {languageMenu}
            <button
              type="button"
              onClick={() => setMenu(true)}
              aria-label={t("navMenu.openMenu")}
              aria-expanded={menu}
              className={`h-10 w-10 ${ROUND_BRAND}`}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M4 7h16M10 12h10M7 17h13"
                  stroke="#fff"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <Dialog.Root open={menu} onOpenChange={setMenu}>
        <Dialog.Portal>
          <Dialog.Content
            aria-describedby={undefined}
            className={`hero-ui ${surface} fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-hero-bg/[.94] px-5 pb-[34px] pt-11 text-hero-fg backdrop-blur-[30px] duration-[220ms] data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:slide-out-to-top-3 data-[state=open]:slide-in-from-top-3`}
          >
            <Dialog.Title className="sr-only">{t("navMenu.menuTitle")}</Dialog.Title>
            <div className="flex items-center justify-between">
              {brand(true)}
              <Dialog.Close
                aria-label={t("navMenu.closeMenu")}
                className={`h-11 w-11 ${ROUND_BRAND}`}
              >
                <X className="h-5 w-5" />
              </Dialog.Close>
            </div>

            <nav aria-label={t("navMenu.primary")} className="mt-6">
              {MOBILE_LINKS.map((link) => (
                <Link
                  key={link.to}
                  href={link.to}
                  onClick={() => setMenu(false)}
                  className="flex items-center justify-between border-b border-hero-fg/10 py-3.5 text-[21px] font-semibold leading-[25px] tracking-[-0.4px]"
                >
                  {t(link.key)}
                  <ArrowRight className="h-4 w-4 shrink-0 opacity-50" />
                </Link>
              ))}
            </nav>

            <p className="mt-6 text-[11px] font-semibold uppercase tracking-[2px] text-hero-fg/50">
              {t("navMenu.moreHeading")}
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-2.5">
              {MOBILE_CARDS.map(({ to, icon: Icon, title, text }) => (
                <Link
                  key={to}
                  href={to}
                  onClick={() => setMenu(false)}
                  className="rounded-[16px] border border-hero-fg/10 bg-hero-fg/[0.04] p-3.5"
                >
                  <span className="grid h-[34px] w-[34px] place-items-center rounded-[12px] border border-hero-fg/[0.14]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="mt-2.5 block text-[15px] font-semibold leading-[18px]">
                    {t(title)}
                  </span>
                  <span className="block text-xs text-hero-fg/55">{t(text)}</span>
                </Link>
              ))}
            </div>

            <div className="mt-auto pt-6">
              <Link
                href="/contact"
                onClick={() => setMenu(false)}
                className={`block py-[15px] text-center text-sm leading-4 ${BRAND_PILL}`}
              >
                {t("navMenu.contactUs")}
              </Link>
              <div className="mt-4 flex items-center justify-center gap-6 text-[13px] text-hero-fg/80">
                <button
                  type="button"
                  onClick={() => {
                    setMenu(false);
                    setSearchOpen(true);
                  }}
                  className="flex items-center gap-2"
                >
                  <Search className="h-4 w-4" />
                  {t("navMenu.search")}
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage(language === "en" ? "zh" : "en")}
                  className="flex items-center gap-2"
                >
                  <Globe className="h-4 w-4" />
                  EN / 中文
                </button>
                <button type="button" onClick={toggleTheme} className="flex items-center gap-2">
                  <ThemeIcon className="h-4 w-4" />
                  {themeLabel}
                </button>
              </div>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}

function Chip({
  color,
  label,
  className = "",
}: {
  color: string;
  label: string;
  className?: string;
}) {
  return (
    <span
      className={`flex items-center gap-2 whitespace-nowrap rounded-[10px] border border-hero-fg/10 bg-hero-bg px-2.5 py-1.5 text-xs font-medium ${className}`}
    >
      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
      {label}
    </span>
  );
}

function CardText({ title, text }: { title: string; text: string }) {
  return (
    <>
      <span className="mt-3.5 block text-base font-semibold leading-5">{title}</span>
      <span className="mb-1 mt-1 block text-[13px] leading-4 text-hero-fg/60">{text}</span>
    </>
  );
}

function ListItem({
  to,
  icon: Icon,
  title,
  text,
}: {
  to: "/led-displays" | "/partners" | "/careers";
  icon: LucideIcon;
  title: string;
  text: string;
}) {
  return (
    <Link
      href={to}
      className={`${MEGA_CARD} flex items-center gap-3 bg-hero-fg/[0.03] pl-3 pr-1.5`}
    >
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] border border-hero-fg/[0.14]">
        <Icon className="h-4 w-4" />
      </span>
      <span className="min-w-0">
        <span className="block text-[15px] font-semibold leading-5">{title}</span>
        <span className="block text-xs leading-4 text-hero-fg/60">{text}</span>
      </span>
    </Link>
  );
}
