import type { ReactNode } from "react";
import { SiteImage } from "@/components/site/SiteImage";
import { BRAND_GRADIENT } from "@/components/site/contact/links";

export const GRADIENT = BRAND_GRADIENT;

/** Small caps label with a short accent line in front. */
export function Eyebrow({ children, center = false }: { children: ReactNode; center?: boolean }) {
  return (
    <p
      className={`flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[.12em] text-[var(--c-accent)] ${
        center ? "justify-center" : ""
      }`}
    >
      <span aria-hidden="true" className="h-0.5 w-7 bg-[var(--c-accent)]" />
      {children}
    </p>
  );
}

export function SectionHead({
  eyebrow,
  title,
  sub,
  id,
}: {
  eyebrow: string;
  title: string;
  sub: string;
  id?: string;
}) {
  return (
    <div className="mx-auto flex max-w-[680px] flex-col items-center gap-4 text-center">
      <Eyebrow center>{eyebrow}</Eyebrow>
      <h2
        id={id}
        className="font-hero text-[28px] font-bold leading-[1.15] tracking-[-.03em] lg:text-[44px] lg:leading-[1.12]"
      >
        {title}
      </h2>
      <p className="max-w-[640px] text-[15px] leading-[1.6] text-[var(--c-muted)] lg:text-[17px]">
        {sub}
      </p>
    </div>
  );
}

/**
 * A company's logo. The artwork is dark, so it sits on a white plate in both themes.
 * `small` fits the merger chips; the default fits the company card heads.
 */
export function CompanyLogo({
  src,
  name,
  small = false,
}: {
  src: string;
  name: string;
  small?: boolean;
}) {
  return (
    <span
      className={`grid shrink-0 place-items-center border border-[var(--c-border)] bg-white ${
        small ? "h-7 w-[72px] rounded-full px-2" : "h-[52px] w-[132px] rounded-2xl px-3"
      }`}
    >
      <SiteImage
        src={src}
        alt={name}
        sizes={small ? "72px" : "132px"}
        className={`w-full object-contain ${small ? "h-5" : "h-9"}`}
      />
    </span>
  );
}
