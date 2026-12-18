"use client";

import { LayoutGrid, List, SearchX, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CategoryChips } from "@/components/site/products/CategoryChips";
import { FilterBar } from "@/components/site/products/FilterBar";
import { FiltersPanel, type FilterDraft } from "@/components/site/products/FiltersPanel";
import { Pagination } from "@/components/site/products/Pagination";
import {
  ProductCard,
  ProductCardSkeleton,
  type QuoteMode,
} from "@/components/site/products/ProductCard";
import { ProductsHero } from "@/components/site/products/ProductsHero";
import { QuickView } from "@/components/site/products/QuickView";
import { QuoteModal } from "@/components/site/products/QuoteModal";
import { SortMenu } from "@/components/site/products/SortMenu";
import { ShowroomBanner } from "@/components/site/products/ShowroomBanner";
import { useText } from "@/components/site/products/text";
import { track } from "@/lib/analytics";
import { cmsClient } from "@/lib/cms-db";
import {
  CATEGORY_CHIPS,
  PAGE_SIZE,
  browse,
  matches,
  parseBrowse,
  toQuery,
  type BrowseState,
} from "@/lib/products-browse";
import { PRODUCTS, type ProductItem } from "@/lib/products-data";

type Params = Record<string, string | string[] | undefined>;

const SAVED_KEY = "ml-saved-products";

function fromCms(items: Awaited<ReturnType<typeof cmsClient.getProducts>>): ProductItem[] {
  return (items ?? []).map((c) => ({
    ...c,
    gallery: c.gallery || [c.image],
    specs: c.specs.map((s) => ({
      label: s.label,
      labelZh: s.labelZh || s.label,
      value: s.value,
      valueZh: s.valueZh || s.value,
    })),
    featuresZh: c.featuresZh || c.features,
  })) as ProductItem[];
}

export function ProductsPage({ params }: { params: Params }) {
  const { zh, L } = useText();
  const [state, setState] = useState<BrowseState>(() => parseBrowse(params));
  const stateRef = useRef(state);
  stateRef.current = state;
  const [searchText, setSearchText] = useState(state.q);
  const [productList, setProductList] = useState<ProductItem[]>(PRODUCTS);
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [quickView, setQuickView] = useState<ProductItem | null>(null);
  const [quote, setQuote] = useState<{ product: ProductItem; mode: QuoteMode } | null>(null);
  const [saved, setSaved] = useState<string[]>([]);
  const loadTimer = useRef<number>(0);

  // Products added in the admin area come first.
  useEffect(() => {
    const load = () =>
      cmsClient.getProducts().then((items) => {
        const cms = fromCms(items);
        if (!cms.length) return;
        const ids = new Set(cms.map((p) => p.id));
        setProductList([...cms, ...PRODUCTS.filter((p) => !ids.has(p.id))]);
      });
    load();
    window.addEventListener("mashariki_cms_change", load);
    return () => window.removeEventListener("mashariki_cms_change", load);
  }, []);

  useEffect(() => {
    try {
      setSaved(JSON.parse(localStorage.getItem(SAVED_KEY) ?? "[]"));
    } catch {
      /* ignore */
    }
  }, []);
  const toggleSave = (id: string) =>
    setSaved((current) => {
      const next = current.includes(id) ? current.filter((x) => x !== id) : [...current, id];
      try {
        localStorage.setItem(SAVED_KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });

  const scrollToResults = useCallback(() => {
    window.setTimeout(() => {
      const target = document.getElementById("results");
      if (!target) return;
      const bar = document.querySelector("[data-sticky-bar]")?.getBoundingClientRect().height ?? 0;
      const desktop = window.matchMedia("(min-width: 64rem)").matches;
      const top = target.getBoundingClientRect().top + window.scrollY - bar - (desktop ? 28 : 92);
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top, behavior: calm ? "auto" : "smooth" });
    }, 0);
  }, []);

  // Skeletons while "loading", then the grid fades in.
  const flash = useCallback(() => {
    window.clearTimeout(loadTimer.current);
    setLoading(true);
    loadTimer.current = window.setTimeout(() => setLoading(false), 320);
  }, []);
  useEffect(() => () => window.clearTimeout(loadTimer.current), []);

  /** Apply a change. Anything but a page change starts again at page 1. */
  const commit = useCallback(
    (patch: Partial<BrowseState>, history: "push" | "replace" = "push") => {
      const next = { ...stateRef.current, ...patch, page: patch.page ?? 1 };
      stateRef.current = next;
      setState(next);
      const url = `${window.location.pathname}${toQuery(next)}`;
      if (history === "push") window.history.pushState(null, "", url);
      else window.history.replaceState(null, "", url);
      if (history === "push") flash();
    },
    [flash],
  );

  // A search from the header, or the Back button, changes the address.
  const paramsKey = JSON.stringify(params);
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const next = parseBrowse(params);
    setState(next);
    setSearchText(next.q);
    if (next.q) scrollToResults();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paramsKey]);
  useEffect(() => {
    const onPop = () => {
      const next = parseBrowse(new URLSearchParams(window.location.search));
      setState(next);
      setSearchText(next.q);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // Typing in the search waits 250 ms, then replaces the address instead of adding to history.
  useEffect(() => {
    const value = searchText.trim();
    if (value === stateRef.current.q) return;
    const timer = window.setTimeout(() => commit({ q: value }, "replace"), 250);
    return () => window.clearTimeout(timer);
  }, [searchText, commit]);

  const { results, page, pageCount, items, from, to } = useMemo(
    () => browse(productList, state),
    [productList, state],
  );
  const total = productList.length;

  const hrefFor = (patch: Partial<BrowseState>) => `/products${toQuery({ ...state, ...patch })}`;
  const goToPage = (n: number) => {
    commit({ page: n }, "push");
    scrollToResults();
  };
  const selectCategory = (slug: string | null) => {
    commit({ categories: slug ? [slug] : [] });
    scrollToResults();
  };
  const runSearch = (query: string) => {
    setSearchText(query);
    commit({ q: query }, "push");
    scrollToResults();
  };

  const activeFilters = state.categories.length + (state.mode !== "all" ? 1 : 0);
  const chipName = (slug: string) => {
    const c = CATEGORY_CHIPS.find((x) => x.slug === slug);
    return c ? (zh ? c.zh : c.en) : slug;
  };
  const modeName = {
    all: L("Buy & rent", "购买与租赁"),
    buy: L("Buy", "购买"),
    rent: L("Rent", "租赁"),
  }[state.mode];
  const categorySummary = state.categories.length
    ? state.categories.map(chipName).join(", ")
    : L("All categories", "全部分类");

  const countFor = (draft: FilterDraft) =>
    productList.filter((p) => matches(p, { ...state, ...draft })).length;

  const openQuote = (product: ProductItem, mode: QuoteMode) => {
    setQuickView(null);
    setQuote({ product, mode });
    track("product_view", product.name);
  };

  const tokens: { key: string; label: string; remove: () => void }[] = [
    ...state.categories.map((slug) => ({
      key: `c-${slug}`,
      label: chipName(slug),
      remove: () => commit({ categories: state.categories.filter((s) => s !== slug) }),
    })),
    ...(state.mode !== "all"
      ? [{ key: "mode", label: modeName, remove: () => commit({ mode: "all" as const }) }]
      : []),
    ...(state.q
      ? [
          {
            key: "q",
            label: `“${state.q}”`,
            remove: () => {
              setSearchText("");
              commit({ q: "" });
            },
          },
        ]
      : []),
  ];
  const clearAll = () => {
    setSearchText("");
    commit({ mode: "all", categories: [], q: "" });
  };

  const containerWidth = "mx-auto w-full px-4 lg:w-[min(1200px,100%-48px)] lg:px-0";
  const gridKey = JSON.stringify([state.mode, state.categories, state.q, state.sort, page]);

  return (
    <div className="products-ui pb-16 lg:pb-24">
      <ProductsHero
        total={total}
        hrefFor={(slug) => hrefFor({ categories: [slug], mode: "all", q: "", page: 1 })}
        onSearch={runSearch}
        onCategory={selectCategory}
      />

      <div className={`${containerWidth} mt-6 lg:mt-8`}>
        <FilterBar
          total={total}
          mode={state.mode}
          onMode={(mode) => commit({ mode })}
          search={searchText}
          onSearch={setSearchText}
          sort={state.sort}
          onSort={(sort) => commit({ sort })}
          activeFilters={activeFilters}
          onOpenFilters={() => setFiltersOpen(true)}
          chips={<CategoryChips selected={state.categories} onSelect={selectCategory} />}
        />

        <div className="mt-5 hidden lg:block">
          <CategoryChips selected={state.categories} onSelect={selectCategory} />
        </div>

        <div
          id="results"
          className="mt-6 flex scroll-mt-32 items-center justify-between gap-3 lg:mt-8"
        >
          <h2 className="min-w-0 text-sm text-[var(--c-muted)]" aria-live="polite">
            <strong className="font-hero text-lg font-bold text-[var(--c-text)] lg:text-xl">
              {L(
                `${results.length} ${results.length === 1 ? "product" : "products"}`,
                `${results.length} 款产品`,
              )}
            </strong>
            <span className="hidden lg:inline">
              {" "}
              · {categorySummary} · {modeName}
            </span>
          </h2>
          <div className="flex items-center gap-3">
            <div className="lg:hidden">
              <SortMenu compact value={state.sort} onChange={(sort) => commit({ sort })} />
            </div>
            <div
              role="group"
              aria-label={L("Layout", "布局")}
              className="hidden gap-0.5 rounded-full bg-[var(--c-surface-2)] p-0.5 lg:flex"
            >
              {(
                [
                  ["grid", LayoutGrid, L("Grid view", "网格视图")],
                  ["list", List, L("List view", "列表视图")],
                ] as const
              ).map(([id, Icon, label]) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={view === id}
                  aria-label={label}
                  onClick={() => setView(id)}
                  className={`grid h-[30px] w-[34px] place-items-center rounded-full ${
                    view === id
                      ? "bg-[var(--c-surface)] text-[var(--c-text)] shadow-sm"
                      : "text-[var(--c-subtle)]"
                  }`}
                >
                  <Icon aria-hidden="true" className="h-4 w-4" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {tokens.length > 0 && (
          <ul className="mt-3 flex flex-wrap items-center gap-2">
            {tokens.map((token) => (
              <li key={token.key}>
                <button
                  type="button"
                  onClick={token.remove}
                  aria-label={L(`Remove filter: ${token.label}`, `移除筛选：${token.label}`)}
                  className="flex h-8 items-center gap-1.5 rounded-full border border-[var(--c-border-strong)] bg-[var(--c-surface)] pl-3.5 pr-2.5 text-[13px] font-medium"
                >
                  {token.label}
                  <X aria-hidden="true" className="h-3.5 w-3.5 text-[var(--c-muted)]" />
                </button>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={clearAll}
                className="px-2 text-[13px] font-semibold text-[var(--c-accent)] hover:underline"
              >
                {L("Clear all", "全部清除")}
              </button>
            </li>
          </ul>
        )}

        <div className="mt-5 lg:mt-6">
          {loading ? (
            <div
              className={`grid gap-4 lg:gap-6 ${view === "list" ? "" : "md:grid-cols-2 lg:grid-cols-3"}`}
              aria-busy="true"
            >
              {Array.from({ length: Math.min(PAGE_SIZE, Math.max(items.length, 3)) }, (_, i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          ) : items.length === 0 ? (
            <div className="rounded-[28px] border border-[var(--c-border)] bg-[var(--c-surface)] px-6 py-16 text-center">
              <SearchX aria-hidden="true" className="mx-auto h-10 w-10 text-[var(--c-subtle)]" />
              <h3 className="mt-4 font-hero text-xl font-bold">
                {L("No products found", "未找到匹配产品")}
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-[var(--c-muted)]">
                {L(
                  "Try another search, a different category, or switch between Buy and Rent.",
                  "请尝试调整搜索词、分类，或在购买与租赁之间切换。",
                )}
              </p>
              <button
                type="button"
                onClick={clearAll}
                className="mt-6 h-11 rounded-full border border-[var(--c-border-strong)] px-6 text-sm font-semibold"
              >
                {L("Reset all filters", "重置所有筛选")}
              </button>
            </div>
          ) : (
            <div
              key={gridKey}
              className={`grid gap-4 lg:gap-6 ${view === "list" ? "" : "md:grid-cols-2 lg:grid-cols-3"}`}
            >
              {items.map((product, i) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={i}
                  list={view === "list"}
                  saved={saved.includes(product.id)}
                  onToggleSave={toggleSave}
                  onQuickView={setQuickView}
                  onQuote={openQuote}
                />
              ))}
            </div>
          )}
        </div>

        <div className="mt-12 lg:mt-16">
          <ShowroomBanner />
        </div>

        {results.length > 0 && (
          <div className="mt-12 lg:mt-16">
            <Pagination
              page={page}
              pageCount={pageCount}
              total={results.length}
              from={from}
              to={to}
              hrefFor={(n) => hrefFor({ page: n })}
              onPage={goToPage}
            />
          </div>
        )}
      </div>

      {filtersOpen && (
        <FiltersPanel
          initial={{ mode: state.mode, categories: state.categories }}
          countFor={countFor}
          total={total}
          onClose={() => setFiltersOpen(false)}
          onApply={(draft) => {
            setFiltersOpen(false);
            commit(draft);
            scrollToResults();
          }}
        />
      )}
      {quickView && (
        <QuickView product={quickView} onClose={() => setQuickView(null)} onQuote={openQuote} />
      )}
      {quote && (
        <QuoteModal
          product={quote.product}
          initialMode={quote.mode}
          onClose={() => setQuote(null)}
        />
      )}
    </div>
  );
}
