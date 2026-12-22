import type { ReactNode } from "react";

export { GRADIENT } from "@/components/site/about/shared";
export { Eyebrow, SectionHead } from "@/components/site/about/shared";

/** Amber always means Rent, green always means Buy. */
export const AMBER = "#F59E0B";
export const AMBER_TEXT = "#D97706";
export const GREEN = "#2E9A3C";
export const WA_TINT = "bg-[rgba(37,211,102,.14)] text-[#1DA851]";

export const BTN =
  "flex items-center justify-center gap-2 rounded-[14px] text-[15px] font-semibold transition active:scale-[.98]";

export function WhatsAppGlyph({ className = "h-5 w-5" }: { className?: string }) {
  // lucide "message-circle"
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
    </svg>
  );
}

export function Chip({ children }: { children: ReactNode }) {
  return (
    <li className="inline-flex items-center gap-1.5 rounded-full bg-[var(--c-surface-2)] px-3.5 py-2 text-[13px] font-medium">
      {children}
    </li>
  );
}
