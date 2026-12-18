"use client";

import { ChevronLeft, ChevronRight, Layers } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { CATEGORY_CHIPS } from "@/lib/products-browse";
import { useText } from "./text";

/** One scrollable row of single-select category chips with a fade and scroll buttons. */
export function CategoryChips({
  selected,
  onSelect,
}: {
  selected: string[];
  onSelect: (slug: string | null) => void;
}) {
  const { zh, L } = useText();
  const row = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ left: false, right: true });

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const update = () =>
      setEdge({
        left: el.scrollLeft > 8,
        right: el.scrollLeft + el.clientWidth < el.scrollWidth - 8,
      });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const scroll = (dir: 1 | -1) => row.current?.scrollBy({ left: 300 * dir, behavior: "smooth" });
  const allActive = selected.length === 0;
  const chip =
    "flex h-10 shrink-0 snap-start items-center gap-2 whitespace-nowrap rounded-full px-4 text-sm";
  const fade = "pointer-events-none absolute inset-y-0 w-10 lg:w-40";
  const arrow =
    "absolute top-0 z-10 hidden h-10 w-10 place-items-center rounded-full border border-[var(--c-border-strong)] bg-[var(--c-surface)] text-[var(--c-text)] shadow-sm lg:grid";

  return (
    <div className="relative" role="group" aria-label={L("Product categories", "产品分类")}>
      <div
        ref={row}
        className="scrollbar-hide flex gap-2 overflow-x-auto scroll-smooth snap-x snap-proximity"
      >
        <button
          type="button"
          aria-pressed={allActive}
          onClick={() => onSelect(null)}
          className={`${chip} ${
            allActive
              ? "bg-[var(--c-accent-bg)] font-semibold text-white"
              : "border border-[var(--c-border)] bg-[var(--c-surface)] font-medium text-[var(--c-muted)] hover:border-[var(--c-border-strong)]"
          }`}
        >
          <Layers aria-hidden="true" className="h-4 w-4" />
          {L("All categories", "全部分类")}
        </button>
        {CATEGORY_CHIPS.map((c) => {
          const active = selected.length === 1 && selected[0] === c.slug;
          const inSet = selected.includes(c.slug);
          return (
            <button
              key={c.slug}
              type="button"
              aria-pressed={active}
              onClick={() => onSelect(c.slug)}
              className={`${chip} ${
                active
                  ? "bg-[var(--c-accent-bg)] font-semibold text-white"
                  : `border bg-[var(--c-surface)] font-medium text-[var(--c-muted)] hover:border-[var(--c-border-strong)] ${
                      inSet ? "border-[var(--c-accent)]" : "border-[var(--c-border)]"
                    }`
              }`}
            >
              {zh ? c.zh : c.en}
            </button>
          );
        })}
        <span aria-hidden="true" className="w-12 shrink-0 lg:w-16" />
      </div>
      {edge.left && (
        <>
          <span
            aria-hidden="true"
            className={`${fade} left-0 bg-gradient-to-r from-[var(--c-bg)] to-transparent`}
          />
          <button
            type="button"
            onClick={() => scroll(-1)}
            aria-label={L("Scroll categories left", "向左滚动分类")}
            className={`${arrow} left-0`}
          >
            <ChevronLeft aria-hidden="true" className="h-4 w-4" />
          </button>
        </>
      )}
      {edge.right && (
        <>
          <span
            aria-hidden="true"
            className={`${fade} right-0 bg-gradient-to-l from-[var(--c-bg)] to-transparent`}
          />
          <button
            type="button"
            onClick={() => scroll(1)}
            aria-label={L("Scroll categories right", "向右滚动分类")}
            className={`${arrow} right-0`}
          >
            <ChevronRight aria-hidden="true" className="h-4 w-4" />
          </button>
        </>
      )}
    </div>
  );
}
