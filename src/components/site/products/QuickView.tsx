"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import type { ProductItem } from "@/lib/products-data";
import { Dialog } from "./Dialog";
import { ProductActions, type QuoteMode } from "./ProductCard";
import { useText } from "./text";
import { SiteImage } from "@/components/site/SiteImage";

/** Gallery, the full title (the card cuts it at two lines), the full spec table and the same CTAs. */
export function QuickView({
  product,
  onClose,
  onQuote,
}: {
  product: ProductItem;
  onClose: () => void;
  onQuote: (product: ProductItem, mode: QuoteMode) => void;
}) {
  const { zh, L } = useText();
  const [index, setIndex] = useState(0);
  const images = product.gallery?.length ? product.gallery : [product.image];
  const name = zh ? product.nameZh : product.name;

  return (
    <Dialog label={name} onClose={onClose} wide>
      <div className="grid min-h-0 flex-1 overflow-y-auto lg:grid-cols-[1.1fr_1fr] lg:overflow-hidden">
        <div className="flex flex-col gap-3 p-3 lg:p-4">
          <SiteImage
            sizes="(min-width: 1024px) 560px, 100vw"
            src={images[index]}
            alt={name}
            className="aspect-[4/3] w-full rounded-[22px] bg-[var(--c-surface-2)] object-cover"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = "/images/landscape_plaza.jpg";
            }}
          />
          {images.length > 1 && (
            <ul className="scrollbar-hide flex gap-2 overflow-x-auto">
              {images.map((src, i) => (
                <li key={src} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={L(`Photo ${i + 1}`, `第 ${i + 1} 张图片`)}
                    aria-current={i === index}
                    className={`block h-16 w-20 overflow-hidden rounded-xl border-2 ${
                      i === index ? "border-[var(--c-accent)]" : "border-transparent opacity-70"
                    }`}
                  >
                    <SiteImage
                      sizes="80px"
                      src={src}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex min-h-0 flex-col p-5 pt-2 lg:overflow-y-auto lg:p-8 lg:pr-8 lg:pt-8">
          <p className="text-[11px] font-semibold uppercase tracking-[.08em] text-[var(--c-accent)]">
            {zh ? product.categoryZh : product.category}
          </p>
          <h2 className="mt-2 pr-10 font-hero text-2xl font-bold leading-[1.25]">{name}</h2>
          <p className="mt-3 text-sm leading-[1.6] text-[var(--c-muted)]">
            {zh ? product.descriptionZh : product.description}
          </p>
          <dl className="mt-5 divide-y divide-[var(--c-border)] rounded-2xl border border-[var(--c-border)] text-sm">
            {product.specs.map((spec) => (
              <div key={spec.label} className="grid grid-cols-[40%_1fr] gap-3 px-4 py-2.5">
                <dt className="text-[var(--c-muted)]">{zh ? spec.labelZh : spec.label}</dt>
                <dd className="font-medium">{zh ? spec.valueZh : spec.value}</dd>
              </div>
            ))}
          </dl>
          <ProductActions product={product} onQuote={onQuote} size="modal" />
          <Link
            href={`/products/${product.id}`}
            className="mt-4 flex items-center gap-1.5 self-start text-sm font-semibold text-[var(--c-accent)] hover:underline"
          >
            {L("Full details", "完整详情")}
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </Dialog>
  );
}
