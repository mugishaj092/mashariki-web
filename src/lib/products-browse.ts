// Browsing logic for the products page: URL state, filtering, sorting, paging and card specs.
import type { ProductItem } from "@/lib/products-data";

export type Mode = "all" | "buy" | "rent";
export type Sort = "featured" | "newest" | "name" | "rent-first";

export const PAGE_SIZE = 9;

export interface BrowseState {
  mode: Mode;
  /** Category slugs (the ones used in the URL). */
  categories: string[];
  q: string;
  sort: Sort;
  page: number;
}

export const DEFAULT_STATE: BrowseState = {
  mode: "all",
  categories: [],
  q: "",
  sort: "featured",
  page: 1,
};

/** `slug` goes in the URL, `key` is the `categoryKey` the product data uses. */
export const CATEGORY_CHIPS = [
  { slug: "led-screens", key: "led-screens", en: "LED Screens", zh: "LED显示屏" },
  {
    slug: "solar-energy-storage",
    key: "solar-storage",
    en: "Solar & Energy Storage",
    zh: "太阳能与储能",
  },
  {
    slug: "stage-event-lights",
    key: "stage-events",
    en: "Stage & Event Lights",
    zh: "舞台与活动灯光",
  },
  {
    slug: "bathroom-sanitary",
    key: "bathroom-home",
    en: "Bathroom & Sanitary Ware",
    zh: "卫浴家居与岩板定制",
  },
  { slug: "doors-windows", key: "doors", en: "Doors & Windows", zh: "高端门窗定制" },
  {
    slug: "pendant-decorative",
    key: "decorative",
    en: "Pendant & Decorative",
    zh: "吊灯与艺术装饰灯",
  },
  {
    slug: "table-floor-lamps",
    key: "indoor-home",
    en: "Table & Floor Lamps",
    zh: "台灯、落地灯与家居",
  },
  {
    slug: "street-traffic-lights",
    key: "street-traffic",
    en: "Street & Traffic Lights",
    zh: "道路与交通灯",
  },
  {
    slug: "building-facades",
    key: "building-facade",
    en: "Building & Facades",
    zh: "建筑与立面亮化",
  },
  { slug: "lawn-landscape", key: "landscape", en: "Lawn & Landscape", zh: "草坪与园林景观" },
] as const;

export type CategoryChip = (typeof CATEGORY_CHIPS)[number];

const MODES: Mode[] = ["all", "buy", "rent"];
const SORTS: Sort[] = ["featured", "newest", "name", "rent-first"];
const SLUGS = new Set<string>(CATEGORY_CHIPS.map((c) => c.slug));

type Params = URLSearchParams | Record<string, string | string[] | undefined>;

function read(params: Params, key: string): string {
  const value = params instanceof URLSearchParams ? params.get(key) : params[key];
  const first = Array.isArray(value) ? value[0] : value;
  return first ?? "";
}

export function parseBrowse(params: Params): BrowseState {
  const mode = read(params, "mode") as Mode;
  const sort = read(params, "sort") as Sort;
  const page = Number.parseInt(read(params, "page"), 10);
  return {
    mode: MODES.includes(mode) ? mode : "all",
    categories: read(params, "category")
      .split(",")
      .filter((slug, i, all) => SLUGS.has(slug) && all.indexOf(slug) === i),
    q: read(params, "q").trim(),
    sort: SORTS.includes(sort) ? sort : "featured",
    page: Number.isFinite(page) && page > 0 ? page : 1,
  };
}

/** The query string for a state. Defaults are left out to keep links short. */
export function toQuery(state: BrowseState): string {
  const params = new URLSearchParams();
  if (state.mode !== "all") params.set("mode", state.mode);
  if (state.categories.length) params.set("category", state.categories.join(","));
  if (state.q) params.set("q", state.q);
  if (state.sort !== "featured") params.set("sort", state.sort);
  if (state.page > 1) params.set("page", String(state.page));
  // Commas stay readable in the address bar.
  const query = params.toString().replace(/%2C/gi, ",");
  return query ? `?${query}` : "";
}

export function categoryKeys(slugs: string[]): Set<string> {
  return new Set(CATEGORY_CHIPS.filter((c) => slugs.includes(c.slug)).map((c) => c.key));
}

function corpus(item: ProductItem): string {
  return [
    item.name,
    item.nameZh,
    item.category,
    item.categoryZh,
    item.tagline,
    item.taglineZh,
    item.description,
    item.descriptionZh,
    ...item.features,
    ...item.featuresZh,
    ...item.specs.map((s) => `${s.label} ${s.labelZh} ${s.value} ${s.valueZh}`),
  ]
    .join(" ")
    .toLowerCase();
}

export function matches(
  item: ProductItem,
  state: BrowseState,
  keys = categoryKeys(state.categories),
) {
  if (keys.size && !keys.has(item.categoryKey ?? "")) return false;
  if (state.mode !== "all" && !item.modes.includes(state.mode)) return false;
  const terms = state.q.toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length) {
    const text = corpus(item);
    return terms.every((term) => text.includes(term));
  }
  return true;
}

export function sortProducts(items: ProductItem[], sort: Sort): ProductItem[] {
  const list = [...items]; // Array.prototype.sort is stable, so ties keep the catalogue order.
  switch (sort) {
    case "name":
      return list.sort((a, b) => a.name.localeCompare(b.name));
    case "rent-first":
      return list.sort(
        (a, b) => Number(b.modes.includes("rent")) - Number(a.modes.includes("rent")),
      );
    case "featured":
      // Products with a badge are the ones the team highlights.
      return list.sort((a, b) => Number(Boolean(b.badge)) - Number(Boolean(a.badge)));
    default:
      return list; // "newest": the catalogue lists new products first.
  }
}

export function browse(products: ProductItem[], state: BrowseState) {
  const keys = categoryKeys(state.categories);
  const results = sortProducts(
    products.filter((p) => matches(p, state, keys)),
    state.sort,
  );
  const pageCount = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const page = Math.min(state.page, pageCount);
  const start = (page - 1) * PAGE_SIZE;
  return {
    results,
    page,
    pageCount,
    items: results.slice(start, start + PAGE_SIZE),
    from: results.length ? start + 1 : 0,
    to: Math.min(start + PAGE_SIZE, results.length),
  };
}

/** First, last, current ±1 and "…" for the gaps: 1 2 3 4 5 … 36 / 1 … 9 10 11 … 36 / 1 … 32 33 34 35 36. */
export function pageItems(page: number, total: number): (number | "gap")[] {
  if (total <= 6) return Array.from({ length: total }, (_, i) => i + 1);
  if (page <= 4) return [1, 2, 3, 4, 5, "gap", total];
  if (page >= total - 3) return [1, "gap", total - 4, total - 3, total - 2, total - 1, total];
  return [1, "gap", page - 1, page, page + 1, "gap", total];
}

// The three specs that matter most when comparing, by category. Earlier patterns win.
const SPEC_PRIORITY: Record<string, RegExp[]> = {
  "led-screens": [/pixel pitch/i, /refresh/i, /brightness/i, /ingress/i],
  "solar-storage": [/inverter output/i, /max pv/i, /voltage/i, /energy|capacity/i, /cycle/i],
  "stage-events": [/lamp|source/i, /beam/i, /dmx/i],
  "bathroom-home": [/finish/i, /size|width/i, /fog|mirror/i],
  "street-traffic": [/luminous/i, /ingress/i, /battery/i],
};

export function keySpecs(item: ProductItem) {
  const priority = SPEC_PRIORITY[item.categoryKey ?? ""] ?? [];
  return item.specs
    .map((spec, index) => {
      const hit = priority.findIndex((re) => re.test(spec.label));
      return { spec, index, rank: hit === -1 ? priority.length + index : hit };
    })
    .sort((a, b) => a.rank - b.rank)
    .slice(0, 3)
    .sort((a, b) => a.index - b.index)
    .map(({ spec }) => spec);
}

/**
 * Card values stay short: drop the brackets and the alternatives, then keep the number and its
 * unit ("5,000W Rated / 6,000W Peak" becomes "5,000W", "2.5 mm" stays "2.5 mm").
 */
export function shortValue(value: string): string {
  const first = value
    .replace(/\(.*?\)/g, "")
    .split(/\s+[/|@]\s+/)[0]
    .trim();
  if (!first) return value;
  const words = first.split(/\s+/);
  const at = words.findIndex((w) => /\d/.test(w));
  if (at === -1) {
    const two = words.slice(0, 2).join(" ");
    return two.length <= 14 ? two : words[0];
  }
  let end = at + 1;
  const range = /^[-–]$/.test(words[end] ?? "") && /\d/.test(words[end + 1] ?? "");
  if (range) end += 2;
  else if (/^[\d.,]+$/.test(words[at]) && (words[end] ?? "").length <= 6) end += 1;
  // A leading symbol such as "≥" or ">" belongs to the number.
  return words.slice(/^[^\w]+$/.test(words[0]) ? 0 : at, end).join(" ");
}

/** "Rent screen" for LED screens, "Rent lights" for lighting. */
export function rentLabelKey(item: ProductItem): "screen" | "lights" | "equipment" {
  if (item.categoryKey === "led-screens") return "screen";
  if (item.categoryKey === "stage-events") return "lights";
  return "equipment";
}
