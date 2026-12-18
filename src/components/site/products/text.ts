"use client";

import { useI18n } from "@/lib/i18n/i18n";

/** `L(english, chinese)` picks the text for the visitor's language. */
export function useText() {
  const { language } = useI18n();
  const zh = language === "zh";
  return { zh, L: (en: string, cn: string) => (zh ? cn : en) };
}

export const GRADIENT = "bg-[linear-gradient(90deg,#005a2c,#003a19)] text-white";
