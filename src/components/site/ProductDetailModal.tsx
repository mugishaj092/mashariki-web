import { useEffect } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { IMG, type GalleryItem } from "@/lib/images";
import { ProductImage } from "./ProductImage";
import { useI18n } from "@/lib/i18n/i18n";

export function ProductDetailModal({
  item,
  onClose,
}: {
  item: GalleryItem | null;
  onClose: () => void;
}) {
  const { t, language } = useI18n();
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = originalOverflow;
    };
  }, [item, onClose]);

  if (!item) return null;

  const src = item.img ?? IMG[item.key];
  const caption = language === "zh" ? t(`gallery.items.${item.key}`) : item.caption;
  const category = t(
    `gallery.categories.${item.category.replaceAll(" ", "").replace("&", "And").toLowerCase()}`,
  );
  // Technical values such as model numbers have no translation and show as written.
  const specValue = (value: string, index: number) => {
    if (language !== "zh") return value;
    const key = `gallery.specValues.${item.key}.${index}`;
    const translated = t(key);
    return translated === key ? value : translated;
  };

  const modalContent = (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={caption}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border border-border/60 bg-card shadow-elegant"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative flex min-h-72 max-h-[50vh] items-center justify-center overflow-hidden bg-secondary/40 p-4 sm:min-h-80">
           <ProductImage src={src} alt={language === "zh" ? caption : item.alt} label={caption} fit="contain" />
          <button
            aria-label={t("gallery.close")}
            onClick={onClose}
            className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-border/60 bg-background/80 text-foreground backdrop-blur transition hover:bg-background"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-emerald">
             {category}
          </p>
           <h3 className="mt-2 font-display text-2xl font-semibold">{caption}</h3>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
             {language === "zh" ? t(`gallery.descriptions.${item.key}`) : item.description ?? item.alt}
          </p>

          {item.specs && item.specs.length > 0 && (
            <div className="mt-8">
              <h4 className="text-sm font-semibold uppercase tracking-widest text-foreground/80">
                 {t("gallery.technicalSpecifications")}
              </h4>
              <dl className="mt-4 divide-y divide-border/60 overflow-hidden rounded-2xl border border-border/60">
                {item.specs.map((s, i) => (
                  <div
                    key={s.label}
                    className="grid gap-1 px-4 py-3 sm:grid-cols-[220px_1fr] sm:gap-4"
                  >
                    <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                       {language === "zh" ? t(`gallery.specLabels.${s.label}`) : s.label}
                    </dt>
                    <dd className="text-sm text-foreground">{specValue(s.value, i)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {item.features && item.features.length > 0 && (
            <div className="mt-8">
              <h4 className="text-sm font-semibold uppercase tracking-widest text-foreground/80">
                 {t("gallery.features")}
              </h4>
              <ul className="mt-4 space-y-2">
                {item.features.map((f) => (
                  <li key={f} className="flex gap-3 text-sm leading-6 text-muted-foreground">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald" />
                     {language === "zh" ? t(`gallery.featureText.${item.key}.${item.features?.indexOf(f)}`) : f}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {item.caseStudy && (
            <div className="mt-8 rounded-2xl border border-border/60 bg-secondary/40 p-5">
              <h4 className="text-xs font-semibold uppercase tracking-widest text-foreground/80">
                 {t("gallery.caseStudy")}
              </h4>
               <p className="mt-2 text-sm leading-6 text-muted-foreground">
                 {language === "zh" ? t(`gallery.caseStudies.${item.key}`) : item.caseStudy}
               </p>
            </div>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/contact"
              onClick={onClose}
              className="inline-flex items-center rounded-full gradient-emerald px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-elegant transition hover:opacity-90"
            >
               {t("gallery.requestQuote")}
            </Link>
            <button
              onClick={onClose}
              className="inline-flex items-center rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground/80 transition hover:text-foreground"
            >
               {t("gallery.close")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return typeof document !== "undefined" ? createPortal(modalContent, document.body) : modalContent;
}
