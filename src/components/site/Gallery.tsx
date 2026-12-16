"use client";

import { useEffect, useState } from "react";
import { GALLERY, IMG, type GalleryItem } from "@/lib/images";
import { FadeUp } from "./Motion";
import { ProductImage } from "./ProductImage";
import { ProductDetailModal } from "./ProductDetailModal";
import { useI18n } from "@/lib/i18n/i18n";

const CATS = [
  "All",
  "Urban Lighting",
  "Landscape",
  "Solar & Storage",
  "Smart City",
  "Stadium",
  "Displays",
  "Stage",
  "Products",
  "Corporate",
] as const;

function matches(item: GalleryItem, q: string, translated: string[] = []) {
  const hay = [
    ...translated,
    item.caption,
    item.alt,
    item.category,
    item.description ?? "",
    ...(item.tags ?? []),
    ...(item.features ?? []),
    ...(item.specs ?? []).map((s) => `${s.label} ${s.value}`),
  ]
    .join(" ")
    .toLowerCase();
  return q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => hay.includes(word));
}

export function Gallery({
  items = GALLERY,
  showFilter = true,
  query = "",
}: {
  items?: GalleryItem[];
  showFilter?: boolean;
  query?: string;
}) {
  const { t, language } = useI18n();
  const [cat, setCat] = useState<(typeof CATS)[number]>("All");
  const [active, setActive] = useState<GalleryItem | null>(null);
  const q = query.trim();
  const categoryLabel = (category: string) =>
    t(`gallery.categories.${category.replaceAll(" ", "").replace("&", "And").toLowerCase()}`);
  const itemLabel = (item: GalleryItem) =>
    language === "zh" ? t(`gallery.items.${item.key}`) : item.caption;

  useEffect(() => {
    if (q) setCat("All");
  }, [q]);

  let filtered = cat === "All" ? items : items.filter((i) => i.category === cat);
  // Chinese names and categories are searchable too, so a query typed in Chinese finds items.
  if (q)
    filtered = filtered.filter((i) =>
      matches(i, q, [
        t(`gallery.items.${i.key}`),
        t(`gallery.descriptions.${i.key}`),
        categoryLabel(i.category),
      ]),
    );

  return (
    <div>
      {q && (
        <p className="mb-6 text-sm text-muted-foreground">
          {language === "zh"
            ? `找到 ${filtered.length} 个与 `
            : `${filtered.length} result${filtered.length === 1 ? "" : "s"} for `}
          <span className="font-medium text-foreground">"{q}"</span>
          {language === "zh" && " 相关的结果"}
        </p>
      )}
      {showFilter && (
        <div className="mb-8 flex flex-wrap gap-2">
          {CATS.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-full border px-4 py-1.5 text-xs font-medium transition ${
                cat === c
                  ? "border-emerald bg-emerald text-primary-foreground"
                  : "border-border/70 text-muted-foreground hover:text-foreground"
              }`}
            >
              {categoryLabel(c)}
            </button>
          ))}
        </div>
      )}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item, i) => (
          <FadeUp key={item.key} delay={(i % 6) * 0.05}>
            <button
              type="button"
              onClick={() => setActive(item)}
              aria-label={`${t("gallery.viewDetails")}：${itemLabel(item)}`}
              className={`group relative block w-full overflow-hidden rounded-2xl border bg-card text-left shadow-sm transition hover:shadow-elegant focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald ${
                q ? "border-emerald/60 ring-1 ring-emerald/30" : "border-border/60"
              }`}
            >
              <div className="aspect-[4/3] overflow-hidden bg-secondary/40 border-b border-border/40 p-2 flex items-center justify-center">
                <ProductImage
                  src={item.img ?? IMG[item.key]}
                  alt={language === "zh" ? itemLabel(item) : item.alt}
                  label={itemLabel(item)}
                  fit="contain"
                  className="transition duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex items-center justify-between gap-3 p-4">
                <span className="text-sm font-medium">{itemLabel(item)}</span>
                <span className="text-xs text-muted-foreground">{categoryLabel(item.category)}</span>
              </div>
              <span className="pointer-events-none absolute inset-x-0 bottom-14 mx-4 rounded-full bg-background/90 px-3 py-1 text-center text-[11px] font-medium uppercase tracking-widest text-foreground opacity-0 backdrop-blur transition group-hover:opacity-100">
                {t("gallery.viewDetails")}
              </span>
            </button>
          </FadeUp>
        ))}
      </div>
      {filtered.length === 0 && (
        <p className="rounded-2xl border border-border/60 bg-card p-10 text-center text-sm text-muted-foreground">
          {t("gallery.noMatches")}
        </p>
      )}
      <ProductDetailModal item={active} onClose={() => setActive(null)} />
    </div>
  );
}
