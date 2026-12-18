"use client";

import { Search, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Mode } from "@/lib/products-browse";
import { ModeSwitch } from "./ModeSwitch";
import { SortMenu } from "./SortMenu";
import { useText } from "./text";
import type { Sort } from "@/lib/products-browse";

/**
 * The sticky bar: mode switch, search, sort and the Filters button.
 * On phones it is search + a round Filters button, the segmented control, then `chips`.
 */
export function FilterBar({
  total,
  mode,
  onMode,
  search,
  onSearch,
  sort,
  onSort,
  activeFilters,
  onOpenFilters,
  chips,
}: {
  total: number;
  mode: Mode;
  onMode: (mode: Mode) => void;
  search: string;
  onSearch: (value: string) => void;
  sort: Sort;
  onSort: (sort: Sort) => void;
  activeFilters: number;
  onOpenFilters: () => void;
  /** Phone only: the category chips live inside the sticky area. */
  chips: ReactNode;
}) {
  const { L } = useText();
  const input = useRef<HTMLInputElement>(null);
  const sentinel = useRef<HTMLDivElement>(null);
  const [stuck, setStuck] = useState(false);

  // `/` focuses the search from anywhere, unless the visitor is already typing.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      const typing = el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName);
      if (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        input.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // A sentinel just above the bar tells us when it has reached the top and is stuck.
  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setStuck(!entry.isIntersecting), {
      rootMargin: "-76px 0px 0px 0px",
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const placeholder = L(
    `Search ${total} products — LED screens, inverters, stage lights…`,
    `搜索 ${total} 款产品 — LED大屏、逆变器、舞台灯…`,
  );
  const shortPlaceholder = L(`Search ${total} products`, `搜索 ${total} 款产品`);

  const field = (height: string, placeholderText: string, hint: boolean) => (
    <div className={`relative min-w-0 flex-1 ${height}`}>
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--c-subtle)]"
      />
      <input
        ref={hint ? input : undefined}
        type="search"
        value={search}
        onChange={(e) => onSearch(e.target.value)}
        placeholder={placeholderText}
        aria-label={L("Search products", "搜索产品")}
        className="p-input h-full w-full appearance-none truncate focus:shadow-[inset_0_0_0_1px_var(--c-border-strong)] rounded-full bg-[var(--c-surface-2)] pl-11 pr-12 text-sm text-[var(--c-text)] placeholder:text-[var(--c-subtle)] [&::-webkit-search-cancel-button]:hidden"
      />
      {search ? (
        <button
          type="button"
          onClick={() => {
            onSearch("");
            input.current?.focus();
          }}
          aria-label={L("Clear search", "清除搜索")}
          className="absolute right-3 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-[var(--c-muted)] hover:bg-[var(--c-surface-2)]"
        >
          <X aria-hidden="true" className="h-4 w-4" />
        </button>
      ) : (
        hint && (
          <kbd
            aria-hidden="true"
            className="absolute right-3 top-1/2 hidden h-6 w-6 -translate-y-1/2 place-items-center rounded-md border border-[var(--c-border-strong)] text-xs text-[var(--c-muted)] lg:grid"
          >
            /
          </kbd>
        )
      )}
    </div>
  );

  const badge = activeFilters > 0 && (
    <span className="grid h-[18px] min-w-[18px] place-items-center rounded-full bg-[#2e9a3c] px-1 text-[11px] font-semibold text-white">
      {activeFilters}
    </span>
  );

  return (
    <>
      <div ref={sentinel} aria-hidden="true" className="h-px" />
      <div
        data-sticky-bar
        className={`p-sticky sticky top-[76px] z-30 -mx-4 bg-[var(--c-bg)] px-4 pb-3 pt-2 lg:top-3 lg:mx-0 lg:bg-transparent lg:p-0 ${
          stuck ? "shadow-[0_8px_16px_-12px_rgba(0,0,0,.2)] lg:shadow-none" : ""
        }`}
      >
        {/* Desktop */}
        <div
          className={`p-sticky hidden h-16 items-center gap-2.5 rounded-[22px] border border-[var(--c-border)] p-2.5 lg:flex ${
            stuck
              ? "bg-[var(--c-surface)]/90 shadow-[0_12px_32px_-8px_rgba(0,0,0,.18)] backdrop-blur-[12px]"
              : "bg-[var(--c-surface)] shadow-[0_12px_32px_-8px_rgba(0,0,0,.06)]"
          }`}
        >
          <ModeSwitch value={mode} onChange={onMode} />
          {field("h-11", placeholder, true)}
          <SortMenu value={sort} onChange={onSort} />
          <button
            type="button"
            onClick={onOpenFilters}
            className="flex h-11 shrink-0 items-center gap-2.5 rounded-full bg-[var(--c-text)] px-5 text-sm font-semibold text-[var(--c-surface)]"
          >
            <SlidersHorizontal aria-hidden="true" className="h-4 w-4" />
            {L("Filters", "筛选")}
            {badge}
          </button>
        </div>

        {/* Phone */}
        <div className="flex flex-col gap-3 lg:hidden">
          <div className="flex items-center gap-3">
            {field("h-12", shortPlaceholder, false)}
            <button
              type="button"
              onClick={onOpenFilters}
              aria-label={L("Filters", "筛选")}
              className="relative grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[var(--c-text)] text-[var(--c-surface)]"
            >
              <SlidersHorizontal aria-hidden="true" className="h-5 w-5" />
              {activeFilters > 0 && (
                <span className="absolute -right-0.5 -top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-[#2e9a3c] px-1 text-[11px] font-semibold text-white">
                  {activeFilters}
                </span>
              )}
            </button>
          </div>
          <ModeSwitch value={mode} onChange={onMode} fill />
          {chips}
        </div>
      </div>
    </>
  );
}
