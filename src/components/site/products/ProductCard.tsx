"use client";

import {
  ArrowRight,
  Calendar,
  Eye,
  Heart,
  ImageIcon,
  MessageCircle,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { absoluteUrl } from "@/lib/seo";
import { track } from "@/lib/analytics";
import { keySpecs, rentLabelKey, shortValue } from "@/lib/products-browse";
import { WHATSAPP_NUMBER, type ProductItem } from "@/lib/products-data";
import { GRADIENT, useText } from "./text";
import { SiteImage } from "@/components/site/SiteImage";

const GLASS = "bg-[#0b1512]/45 text-white backdrop-blur-[14px] border border-white/15";

export type QuoteMode = "buy" | "rent";

/** Everything a product's call-to-action buttons need, shared by the card and quick view. */
export function ProductActions({
  product,
  onQuote,
  size = "card",
}: {
  product: ProductItem;
  onQuote: (product: ProductItem, mode: QuoteMode) => void;
  size?: "card" | "modal";
}) {
  const { zh, L } = useText();
  const canRent = product.modes.includes("rent");
  const name = zh ? product.nameZh : product.name;
  const rentText = {
    screen: L("Rent screen", "租赁大屏"),
    lights: L("Rent lights", "租赁灯光"),
    equipment: L("Rent", "租赁"),
  }[rentLabelKey(product)];

  const base =
    "inline-flex h-[46px] min-w-0 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-[14px] px-3 text-sm font-semibold transition active:scale-[.98]";
  const primary = `${base} ${GRADIENT} shadow-[0_8px_18px_-8px_rgba(0,58,25,.5)] hover:brightness-110`;
  const secondary = `${base} bg-[var(--c-surface-2)] text-[var(--c-text)] hover:bg-[var(--c-border)]`;

  const whatsapp = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi, I'm interested in: ${name} (${absoluteUrl(`/products/${product.id}`)})`,
  )}`;

  return (
    <div className={`relative z-10 flex gap-2 ${size === "modal" ? "mt-5" : ""}`}>
      {canRent ? (
        <>
          <button type="button" onClick={() => onQuote(product, "rent")} className={primary}>
            <Calendar aria-hidden="true" className="h-4 w-4 shrink-0" />
            {rentText}
          </button>
          <button type="button" onClick={() => onQuote(product, "buy")} className={secondary}>
            <ShoppingBag aria-hidden="true" className="h-4 w-4 shrink-0" />
            {L("Buy quote", "购买询价")}
          </button>
        </>
      ) : (
        <>
          <button type="button" onClick={() => onQuote(product, "buy")} className={primary}>
            <ShoppingBag aria-hidden="true" className="h-4 w-4 shrink-0" />
            {L("Request quote", "索取报价")}
          </button>
          <Link href={`/products/${product.id}`} className={secondary}>
            <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
            {L("Details", "详情")}
          </Link>
        </>
      )}
      <a
        href={whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track("whatsapp_click", product.name)}
        aria-label={L(`Ask about ${name} on WhatsApp`, `通过 WhatsApp 咨询 ${name}`)}
        className="grid h-[46px] w-[46px] shrink-0 place-items-center rounded-[14px] bg-[rgba(37,211,102,.14)] text-[#1da851] transition hover:bg-[rgba(37,211,102,.24)]"
      >
        <MessageCircle aria-hidden="true" className="h-[18px] w-[18px]" />
      </a>
    </div>
  );
}

export function ProductCard({
  product,
  index,
  list,
  saved,
  onToggleSave,
  onQuickView,
  onQuote,
}: {
  product: ProductItem;
  index: number;
  list: boolean;
  saved: boolean;
  onToggleSave: (id: string) => void;
  onQuickView: (product: ProductItem) => void;
  onQuote: (product: ProductItem, mode: QuoteMode) => void;
}) {
  const { zh, L } = useText();
  const name = zh ? product.nameZh : product.name;
  const category = zh ? product.categoryZh : product.category;
  const badge = zh && product.badgeZh ? product.badgeZh : product.badge;
  const photos = product.gallery?.length ?? 1;
  const canRent = product.modes.includes("rent");

  return (
    <article
      style={{ "--i": index } as React.CSSProperties}
      className={`p-card p-enter relative flex rounded-[28px] border border-[var(--c-border)] bg-[var(--c-surface)] p-1.5 ${
        list ? "flex-col sm:flex-row" : "flex-col"
      }`}
    >
      <div
        className={`relative aspect-[372/280] shrink-0 overflow-hidden rounded-[22px] bg-[var(--c-surface-2)] ${
          list ? "sm:aspect-auto sm:w-[372px]" : ""
        }`}
      >
        <SiteImage
          sizes="(min-width: 1024px) 384px, (min-width: 768px) 50vw, 100vw"
          src={product.image}
          alt={name}
          loading="lazy"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = "/images/landscape_plaza.jpg";
          }}
          className="p-card__img absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.3)_0%,transparent_28%,transparent_60%,rgba(0,0,0,.5)_100%)]"
        />
        <div aria-hidden="true" className="p-card__tint absolute inset-0 bg-[#0b1512]/[.18]" />

        {badge && (
          <span className="absolute left-3.5 top-3.5 flex h-7 max-w-[70%] items-center gap-1.5 rounded-full bg-white/95 px-3 text-[11px] font-semibold text-[#0b1512]">
            <Sparkles aria-hidden="true" className="h-3 w-3 shrink-0 text-[#005a2c]" />
            <span className="truncate">{badge}</span>
          </span>
        )}

        <button
          type="button"
          onClick={() => onToggleSave(product.id)}
          aria-pressed={saved}
          aria-label={saved ? L("Remove from saved", "取消收藏") : L("Save product", "收藏产品")}
          className={`absolute right-3.5 top-3.5 z-10 grid h-[38px] w-[38px] place-items-center rounded-full ${GLASS}`}
        >
          <Heart aria-hidden="true" className={`h-[18px] w-[18px] ${saved ? "fill-white" : ""}`} />
        </button>

        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="p-card__quick absolute left-1/2 top-1/2 z-10 -mt-[22px] hidden h-11 -translate-x-1/2 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-[#0b1512] shadow-lg lg:flex"
        >
          <Eye aria-hidden="true" className="h-4 w-4" />
          {L("Quick view", "快速查看")}
        </button>

        <div className="absolute inset-x-3.5 bottom-3.5 flex items-center justify-between gap-2">
          <div className="flex gap-1.5">
            {canRent ? (
              <>
                <Availability dot="#5fcb73" label={L("Buy", "购买")} />
                <Availability dot="#fbbf24" label={L("Rent", "租赁")} />
              </>
            ) : (
              <Availability dot="#5fcb73" label={L("Direct sale", "直接销售")} />
            )}
          </div>
          {photos > 1 && (
            <span
              className={`flex h-7 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium ${GLASS}`}
            >
              <ImageIcon aria-hidden="true" className="h-3.5 w-3.5" />
              <span className="sr-only">{L("Photos:", "图片：")}</span>
              {photos}
            </span>
          )}
        </div>
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-2.5 px-3.5 pb-2.5 pt-[18px]">
        <p className="text-[11px] font-semibold uppercase tracking-[.08em] text-[var(--c-accent)]">
          {category}
        </p>
        <h2 className="p-card__title line-clamp-2 font-hero text-[19px] font-bold leading-[1.28]">
          {/* A stretched link: the whole card opens the product, the buttons sit above it. */}
          <Link
            href={`/products/${product.id}`}
            className="after:absolute after:inset-0 after:rounded-[28px] after:content-['']"
          >
            {name}
          </Link>
        </h2>
        <p className="line-clamp-2 text-[13px] leading-[1.5] text-[var(--c-muted)]">
          {zh ? product.taglineZh : product.tagline}
        </p>

        <dl className="mt-auto grid grid-cols-3 border-y border-[var(--c-border)] py-3.5">
          {keySpecs(product).map((spec, i) => (
            <div
              key={spec.label}
              className={`min-w-0 ${i > 0 ? "border-l border-[var(--c-border)] pl-3.5" : ""} ${
                i < 2 ? "pr-2" : ""
              }`}
            >
              <dt className="truncate text-[10px] font-medium uppercase tracking-[.06em] text-[var(--c-subtle)]">
                {shortLabel(zh ? spec.labelZh : spec.label)}
              </dt>
              <dd className="mt-1 truncate font-hero text-[15px] font-bold">
                {shortValue(zh ? spec.valueZh : spec.value)}
              </dd>
            </div>
          ))}
        </dl>

        <ProductActions product={product} onQuote={onQuote} />
      </div>
    </article>
  );
}

function Availability({ dot, label }: { dot: string; label: string }) {
  return (
    <span
      className={`flex h-7 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium ${GLASS}`}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full" style={{ background: dot }} />
      {label}
    </span>
  );
}

/** "Ingress Rating" is "Ingress" on the card; the full label is in the quick view. */
function shortLabel(label: string) {
  return label.replace(/\s*\(.*?\)/g, "").replace(/\s+(rating|specifications?)$/i, "");
}

export function ProductCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="rounded-[28px] border border-[var(--c-border)] bg-[var(--c-surface)] p-1.5"
    >
      <div className="p-skeleton aspect-[372/280] rounded-[22px]" />
      <div className="space-y-3 px-3.5 pb-3 pt-[18px]">
        <div className="p-skeleton h-3 w-1/3 rounded-full" />
        <div className="p-skeleton h-5 w-full rounded-full" />
        <div className="p-skeleton h-5 w-2/3 rounded-full" />
        <div className="p-skeleton mt-4 h-12 w-full rounded-xl" />
        <div className="p-skeleton h-[46px] w-full rounded-[14px]" />
      </div>
    </div>
  );
}
