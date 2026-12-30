"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { Award, Package, ShieldCheck, type LucideIcon } from "lucide-react";
import { Eyebrow, GRADIENT } from "@/components/site/led/shared";
import { useText } from "@/components/site/products/text";
import { BRANDS, type Brand } from "@/lib/home-brands";

const TRUST: { icon: LucideIcon; title: [string, string]; line: [string, string] }[] = [
  {
    icon: Award,
    title: ["Authorised distribution rights", "官方授权经销"],
    line: ["Official partner of each brand", "各品牌官方合作伙伴"],
  },
  {
    icon: ShieldCheck,
    title: ["Genuine products", "正品保证"],
    line: ["Sourced from the brands directly", "直接从品牌方采购"],
  },
  {
    icon: Package,
    title: ["Backed by the maker", "厂家支持"],
    line: ["Warranty and after-sales support", "质保与售后服务"],
  },
];

// Each half of a track must be wider than the screen, or the loop shows a gap. Six tiles are
// about 1340px, so each half holds the row three times and covers screens up to about 4000px.
const PER_HALF = 3;

/** The logo, or the brand name while there is no file for it (or it fails to load). */
function Logo({ brand, copy }: { brand: Brand; copy: boolean }) {
  const { L } = useText();
  const [failed, setFailed] = useState(false);
  if (!brand.logo || failed) return <span className="brand-name">{brand.name}</span>;

  const alt = copy ? "" : L(`${brand.name} logo`, `${brand.name} 标志`);
  const style = { "--scale": brand.scale ?? 1 } as CSSProperties;
  const img = (src: string, className: string) => (
    <img
      src={src}
      alt={alt}
      width={140}
      height={40}
      loading="lazy"
      decoding="async"
      style={style}
      className={className}
      onError={() => setFailed(true)}
    />
  );
  if (!brand.logoDark) return img(brand.logo, "brand-logo");
  return (
    <>
      {img(brand.logo, "brand-logo dark:hidden")}
      {img(brand.logoDark, "brand-logo hidden dark:block")}
    </>
  );
}

function Row({ row }: { row: 1 | 2 }) {
  const brands = BRANDS.filter((b) => b.row === row).sort((a, b) => a.order - b.order);
  const copies = Array.from({ length: PER_HALF * 2 }, (_, i) => i);

  return (
    <div className={`brand-row ${row === 2 ? "brand-row--reverse" : ""}`}>
      <ul className="brand-track">
        {copies.map((copy) =>
          brands.map((brand) => (
            <li
              key={`${copy}-${brand.name}`}
              aria-hidden={copy > 0 || undefined}
              className="flex shrink-0"
            >
              {brand.url ? (
                <Link href={brand.url} tabIndex={copy > 0 ? -1 : undefined} className="brand-tile">
                  <Logo brand={brand} copy={copy > 0} />
                </Link>
              ) : (
                <span className="brand-tile">
                  <Logo brand={brand} copy={copy > 0} />
                </span>
              )}
            </li>
          )),
        )}
      </ul>
    </div>
  );
}

export function AuthorisedBrands() {
  const { L } = useText();

  return (
    <section
      id="brands"
      aria-labelledby="brands-title"
      className="home-ui flex flex-col gap-8 px-5 py-16 lg:gap-12 lg:py-[120px]"
    >
      <div className="mx-auto flex max-w-[760px] flex-col items-center gap-4 text-center">
        <div className="flex items-center gap-2.5">
          <Eyebrow>{L("Authorised brands", "授权品牌")}</Eyebrow>
          <span aria-hidden="true" className="h-0.5 w-7 bg-[var(--c-accent)]" />
        </div>
        <h2
          id="brands-title"
          className="font-hero text-[30px] font-bold leading-[1.08] tracking-[-.03em] lg:text-[48px]"
        >
          {L("Official authorisations from ", "官方授权的")}
          <span className="text-[var(--c-accent)]">{L("leading brands.", "知名品牌。")}</span>
        </h2>
        <p className="text-[15px] leading-[1.6] text-[var(--c-muted)] lg:text-[17px]">
          {L(
            "We hold official authorised distribution rights for top-tier brands in solar, energy storage, lighting and displays — so every product is genuine and backed by its maker.",
            "我们拥有光伏、储能、照明与显示领域一线品牌的官方授权经销权——每件产品均为正品，并由厂家提供支持。",
          )}
        </p>
      </div>

      <div className="mx-auto grid w-full max-w-[1200px] grid-cols-[minmax(0,1fr)] gap-3 md:gap-4">
        <Row row={1} />
        <Row row={2} />
      </div>

      <ul className="flex flex-col gap-2.5 lg:flex-row lg:flex-wrap lg:justify-center lg:gap-4">
        {TRUST.map(({ icon: Icon, title, line }) => (
          <li
            key={title[0]}
            className="flex items-center gap-3.5 rounded-[20px] border border-[var(--c-border)] bg-[var(--c-surface)] py-3.5 pl-3.5 pr-[22px] lg:rounded-full"
          >
            <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${GRADIENT}`}>
              <Icon aria-hidden="true" className="h-[18px] w-[18px]" />
            </span>
            <span className="flex flex-col">
              <span className="text-sm font-semibold">{L(...title)}</span>
              <span className="text-xs text-[var(--c-subtle)]">{L(...line)}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
