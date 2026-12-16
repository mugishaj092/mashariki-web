"use client";

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import enTranslations from "./translations/en.json";
import zhTranslations from "./translations/zh.json";

type Language = "en" | "zh";

interface I18nContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const I18nContext = createContext<I18nContextType | null>(null);

const translations: Record<Language, Record<string, unknown>> = {
  en: enTranslations,
  zh: zhTranslations,
};

function getNestedValue(obj: Record<string, unknown>, key: string): string {
  const parts = key.split(".");
  let current: unknown = obj;
  for (const part of parts) {
    if (current && typeof current === "object" && part in current) {
      current = (current as Record<string, unknown>)[part];
    } else {
      return key;
    }
  }
  return typeof current === "string" ? current : key;
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    const stored = typeof window !== "undefined" ? localStorage.getItem("ml-language") : null;
    if (stored && (stored === "en" || stored === "zh")) {
      setLanguageState(stored);
    } else {
      const prefersZh = typeof window !== "undefined" && window.navigator.language.startsWith("zh");
      if (prefersZh) setLanguageState("zh");
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
    localStorage.setItem("ml-language", language);
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = (key: string): string => {
    const value = getNestedValue(translations[language], key);
    // Strings the team has not translated yet (missing or empty) fall back to English.
    return value && value !== key ? value : getNestedValue(translations.en, key);
  };

  return (
    <I18nContext.Provider value={{ language, setLanguage, t }}>{children}</I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error("useI18n must be used within an I18nProvider");
  }
  return ctx;
}

export type { Language };
