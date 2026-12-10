import { Link } from "@tanstack/react-router";
import { useEffect, useState, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, X, Globe, ChevronDown } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { SearchOverlay } from "./SearchOverlay";
import { useI18n } from "@/lib/i18n/i18n";

export function Header() {
  const { language, setLanguage, t } = useI18n();
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Auto-close menu when clicking outside or pressing Escape
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpen(false);
        setMoreOpen(false);
        setLangOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setMoreOpen(false);
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const languages = [
    { code: "en", label: "EN", name: "English" },
    { code: "zh", label: "中文", name: "Chinese" },
  ];

  const handleLanguageChange = (lang: string) => {
    setLanguage(lang as "en" | "zh");
    setLangOpen(false);
    setOpen(false);
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled || open ? "glass shadow-[0_10px_30px_-20px_rgba(0,0,0,0.35)]" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 min-[380px]:px-4 sm:px-6 lg:px-8">
          <Link to="/" onClick={() => setOpen(false)} className="group flex min-w-0 items-center gap-2.5">
            <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full shadow-elegant transition-transform duration-300 group-hover:scale-105">
              <img
                src="/brand-logo.png"
                alt="Mashariki Life Logo"
                className="h-full w-full object-contain"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = "/logo.png";
                }}
              />
            </span>
            {/* On the narrowest phones only the round logo (which already shows the name) is shown. */}
            <span className="hidden truncate font-display text-sm font-semibold tracking-tight min-[380px]:inline min-[420px]:text-base">
              Mashariki<span className="text-gradient-gold"> Life</span>
            </span>
          </Link>

          <nav className="hidden xl:flex items-center gap-1">
            <Link
              to="/"
              activeOptions={{ exact: true }}
              activeProps={{ className: "text-foreground" }}
              inactiveProps={{ className: "text-foreground/60 hover:text-foreground" }}
              className="rounded-full px-3 py-2 text-sm font-medium transition"
            >
              {t("nav.home")}
            </Link>
            <Link
              to="/about"
              activeProps={{ className: "text-foreground" }}
              inactiveProps={{ className: "text-foreground/60 hover:text-foreground" }}
              className="rounded-full px-3 py-2 text-sm font-medium transition"
            >
              {t("nav.about")}
            </Link>
            <Link
              to="/solutions"
              activeProps={{ className: "text-foreground" }}
              inactiveProps={{ className: "text-foreground/60 hover:text-foreground" }}
              className="rounded-full px-3 py-2 text-sm font-medium transition"
            >
              {t("nav.solutions")}
            </Link>
            <Link
              to="/projects"
              activeProps={{ className: "text-foreground" }}
              inactiveProps={{ className: "text-foreground/60 hover:text-foreground" }}
              className="rounded-full px-3 py-2 text-sm font-medium transition"
            >
              {t("nav.projects")}
            </Link>
            <Link
              to="/products"
              activeProps={{ className: "text-foreground" }}
              inactiveProps={{ className: "text-foreground/60 hover:text-foreground" }}
              className="rounded-full px-3 py-2 text-sm font-medium transition"
            >
              {t("nav.products")}
            </Link>
            <Link
              to="/contact"
              activeProps={{ className: "text-foreground" }}
              inactiveProps={{ className: "text-foreground/60 hover:text-foreground" }}
              className="rounded-full px-3 py-2 text-sm font-medium transition"
            >
              {t("nav.contact")}
            </Link>
            <div className="relative">
              <button
                type="button"
                onClick={() => setMoreOpen((value) => !value)}
                aria-expanded={moreOpen}
                aria-haspopup="menu"
                className="inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium text-foreground/60 transition hover:text-foreground"
              >
                {t("nav.more")}
                <ChevronDown className={`h-4 w-4 transition ${moreOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {moreOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.97 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="absolute right-0 mt-2 w-44 origin-top-right rounded-2xl border border-border/60 bg-background/95 p-2 shadow-elegant backdrop-blur"
                    role="menu"
                  >
                    <Link
                      to="/companies"
                      onClick={() => setMoreOpen(false)}
                      className="block rounded-lg px-3 py-2 text-sm font-medium text-foreground/80 hover:bg-foreground/5"
                    >
                      {t("nav.companies")}
                    </Link>
                    <Link
                      to="/partners"
                      onClick={() => setMoreOpen(false)}
                      className="block rounded-lg px-3 py-2 text-sm font-medium text-foreground/80 hover:bg-foreground/5"
                    >
                      {t("nav.partners")}
                    </Link>
                    <Link
                      to="/news"
                      onClick={() => setMoreOpen(false)}
                      className="block rounded-lg px-3 py-2 text-sm font-medium text-foreground/80 hover:bg-foreground/5"
                    >
                      {t("nav.news")}
                    </Link>
                    <Link
                      to="/careers"
                      onClick={() => setMoreOpen(false)}
                      className="block rounded-lg px-3 py-2 text-sm font-medium text-foreground/80 hover:bg-foreground/5"
                    >
                      {t("nav.careers")}
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          <div className="flex shrink-0 items-center gap-1 min-[380px]:gap-1.5 sm:gap-2">
            <button
              aria-label="Search"
              onClick={() => setSearchOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border/60 text-foreground/80 hover:text-foreground transition hover:border-foreground/30"
            >
              <Search className="h-4 w-4" />
            </button>

            {/* Language dropdown button - visible on ALL screen sizes including mobile */}
            <div className="relative inline-flex">
              <button
                type="button"
                onClick={() => setLangOpen((v) => !v)}
                aria-label="Select Language"
                aria-expanded={langOpen}
                aria-haspopup="menu"
                className="inline-flex h-9 items-center justify-center gap-1 rounded-full border border-border/60 px-2.5 sm:px-3 text-xs font-medium text-foreground/80 hover:text-foreground transition hover:border-foreground/30"
              >
                <Globe className="h-3.5 w-3.5 text-emerald" />
                <span className="font-semibold">{language.toUpperCase()}</span>
                <ChevronDown
                  className={`h-3 w-3 text-muted-foreground transition-transform duration-200 ${
                    langOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.97 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="absolute right-0 top-full mt-2 w-36 origin-top-right rounded-2xl border border-border/60 bg-background/98 p-1.5 shadow-elegant backdrop-blur z-50"
                    role="menu"
                  >
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        type="button"
                        onClick={() => handleLanguageChange(lang.code)}
                        className={`flex items-center justify-between w-full rounded-xl px-3 py-2 text-xs font-medium transition ${
                          language === lang.code
                            ? "text-foreground bg-foreground/10 font-bold"
                            : "text-foreground/80 hover:bg-foreground/5"
                        }`}
                      >
                        <span>{lang.name}</span>
                        <span className="text-[10px] text-muted-foreground uppercase">
                          {lang.label}
                        </span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <ThemeToggle />

            {/* Mobile Hamburger Menu button */}
            <button
              aria-label="Toggle navigation menu"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              className={`xl:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-border/60 transition ${
                open
                  ? "bg-foreground/10 text-foreground"
                  : "text-foreground/80 hover:text-foreground"
              }`}
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
              className="overflow-hidden xl:hidden glass border-t border-border/40 shadow-2xl"
            >
              <div className="mx-auto max-w-7xl px-4 py-4 space-y-3">
                {/* Language Switcher Row in Mobile Menu */}
                <div className="flex items-center justify-between rounded-xl border border-border/60 bg-secondary/30 p-1.5 text-xs">
                  <div className="flex items-center gap-1.5 px-2 text-muted-foreground font-medium">
                    <Globe className="h-3.5 w-3.5 text-emerald" />
                    <span>{language === "zh" ? "界面语言" : "Language"}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleLanguageChange("en")}
                      className={`rounded-lg px-3 py-1 font-semibold transition ${
                        language === "en"
                          ? "bg-primary text-primary-foreground shadow-sm"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      English
                    </button>
                    <button
                      type="button"
                      onClick={() => handleLanguageChange("zh")}
                      className={`rounded-lg px-3 py-1 font-semibold transition ${
                        language === "zh"
                          ? "bg-primary text-primary-foreground shadow-sm"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      中文
                    </button>
                  </div>
                </div>

                {/* Primary navigation grid */}
                <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                  <Link
                    to="/"
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-2 text-sm font-medium text-foreground/80 hover:bg-foreground/5 transition"
                  >
                    {t("nav.home")}
                  </Link>
                  <Link
                    to="/about"
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-2 text-sm font-medium text-foreground/80 hover:bg-foreground/5 transition"
                  >
                    {t("nav.about")}
                  </Link>
                  <Link
                    to="/solutions"
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-2 text-sm font-medium text-foreground/80 hover:bg-foreground/5 transition"
                  >
                    {t("nav.solutions")}
                  </Link>
                  <Link
                    to="/projects"
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-2 text-sm font-medium text-foreground/80 hover:bg-foreground/5 transition"
                  >
                    {t("nav.projects")}
                  </Link>
                  <Link
                    to="/products"
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-2 text-sm font-medium text-foreground/80 hover:bg-foreground/5 transition"
                  >
                    {t("nav.products")}
                  </Link>
                  <Link
                    to="/contact"
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-2 text-sm font-medium text-foreground/80 hover:bg-foreground/5 transition"
                  >
                    {t("nav.contact")}
                  </Link>
                  <Link
                    to="/companies"
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-2 text-sm font-medium text-foreground/80 hover:bg-foreground/5 transition"
                  >
                    {t("nav.companies")}
                  </Link>
                  <Link
                    to="/partners"
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-2 text-sm font-medium text-foreground/80 hover:bg-foreground/5 transition"
                  >
                    {t("nav.partners")}
                  </Link>
                  <Link
                    to="/news"
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-2 text-sm font-medium text-foreground/80 hover:bg-foreground/5 transition"
                  >
                    {t("nav.news")}
                  </Link>
                  <Link
                    to="/careers"
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-2 text-sm font-medium text-foreground/80 hover:bg-foreground/5 transition"
                  >
                    {t("nav.careers")}
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
      </header>

      {/* Backdrop overlay when mobile menu is open - tapping anywhere dismisses the menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpen(false)}
            aria-hidden="true"
            className="fixed inset-0 top-16 z-40 bg-black/60 backdrop-blur-sm xl:hidden"
          />
        )}
      </AnimatePresence>
    </>
  );
}
