// LED Displays: rental & sales. Shared data for the home/about section and the /led-displays page.
// Spec numbers come from the product catalogue (PRODUCTS) so the pages and the catalogue always match.
import { PRODUCTS, WHATSAPP_NUMBER, type ProductItem } from "@/lib/products-data";

export type LedMode = "rent" | "buy";
export type LedVenue = "indoor" | "outdoor";

export const INDOOR_ID = "p29-led-screen";
export const OUTDOOR_ID = "stadium-outdoor-led";

export const LED_PATH = "/led-displays";
export const ledQuoteHref = (mode: LedMode, extra = "") => `${LED_PATH}?mode=${mode}${extra}#quote`;

export const waLink = (text: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export const WA_RENT = "Hi, I'd like to rent an LED screen for my event.";
export const WA_BUY = "Hi, I'd like to buy an LED screen.";

const product = (id: string): ProductItem | undefined => PRODUCTS.find((p) => p.id === id);

const spec = (p: ProductItem | undefined, label: string) =>
  p?.specs.find((s) => s.label.toLowerCase() === label.toLowerCase())?.value;

export interface LedSpecs {
  indoor: { id: string; pitch: string; refresh: string; brightness: string; cabinet: string };
  outdoor: { id: string; pitch: string; brightness: string; rating: string; angle: string };
}

/** Numbers for the two screens, read from the catalogue (with the published values as a fallback). */
export function getLedSpecs(): LedSpecs {
  const i = product(INDOOR_ID);
  const o = product(OUTDOOR_ID);
  return {
    indoor: {
      id: INDOOR_ID,
      pitch: spec(i, "Pixel Pitch") ?? "2.5 mm",
      refresh: spec(i, "Refresh Rate") ?? "3,840 Hz",
      brightness: spec(i, "Brightness") ?? "1,200 nits",
      cabinet: /magnesium/i.test(i?.tagline ?? "Magnesium") ? "Magnesium" : "Die-cast",
    },
    outdoor: {
      id: OUTDOOR_ID,
      pitch: spec(o, "Pixel Pitch") ?? "4.8 mm",
      brightness: spec(o, "Brightness") ?? "5,500 nits",
      rating: spec(o, "Ingress Rating")?.match(/IP\d+/)?.[0] ?? "IP65",
      angle: (spec(o, "Viewing Angle") ?? "140° H").split("/")[0].trim(),
    },
  };
}

export const productName = (id: string) => product(id)?.name ?? "";

export const RENT_TYPES = [
  ["concert", "Concert"],
  ["conference", "Conference"],
  ["wedding", "Wedding"],
  ["church", "Church event"],
  ["sports", "Sports"],
  ["exhibition", "Exhibition"],
  ["other", "Other"],
] as const;

export const BUY_TYPES = [
  ["shop", "Shop front"],
  ["facade", "Facade"],
  ["stadium", "Stadium"],
  ["church-hall", "Church / hall"],
  ["office", "Office"],
  ["other", "Other"],
] as const;

export const typeLabel = (mode: LedMode, slug: string) =>
  (mode === "rent" ? RENT_TYPES : BUY_TYPES).find(([s]) => s === slug)?.[1] ?? "";

export interface LedPrefill {
  mode: LedMode;
  type: string;
  date: string;
  venue: "" | LedVenue;
  product: string;
  /** Bumped on every prefill so the form re-applies it even when values repeat. */
  nonce: number;
}

export const EMPTY_PREFILL: LedPrefill = {
  mode: "rent",
  type: "",
  date: "",
  venue: "",
  product: "",
  nonce: 0,
};

/** Reads ?mode=&type=&date=&venue=&product= from the address bar. */
export function readPrefill(search: string): Partial<LedPrefill> {
  const q = new URLSearchParams(search);
  const out: Partial<LedPrefill> = {};
  const mode = q.get("mode");
  if (mode === "rent" || mode === "buy") out.mode = mode;
  const venue = q.get("venue");
  if (venue === "indoor" || venue === "outdoor") out.venue = venue;
  const type = q.get("type");
  if (type) out.type = type;
  const date = q.get("date");
  if (date && /^\d{4}-\d{2}-\d{2}$/.test(date)) out.date = date;
  const productId = q.get("product");
  if (productId && product(productId)) out.product = productId;
  return out;
}

export const todayISO = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};
