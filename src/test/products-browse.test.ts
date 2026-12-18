import { describe, expect, it } from "vitest";
import {
  PAGE_SIZE,
  browse,
  keySpecs,
  pageItems,
  parseBrowse,
  shortValue,
  toQuery,
} from "@/lib/products-browse";
import { PRODUCTS } from "@/lib/products-data";

describe("pageItems", () => {
  it("truncates like the design", () => {
    expect(pageItems(1, 36)).toEqual([1, 2, 3, 4, 5, "gap", 36]);
    expect(pageItems(10, 36)).toEqual([1, "gap", 9, 10, 11, "gap", 36]);
    expect(pageItems(34, 36)).toEqual([1, "gap", 32, 33, 34, 35, 36]);
    expect(pageItems(2, 3)).toEqual([1, 2, 3]);
  });
});

describe("URL state", () => {
  it("round-trips and drops defaults and unknown values", () => {
    const query = "?mode=rent&category=led-screens,stage-event-lights&q=4.8mm&sort=name&page=2";
    const state = parseBrowse(new URLSearchParams(query));
    expect(state).toEqual({
      mode: "rent",
      categories: ["led-screens", "stage-event-lights"],
      q: "4.8mm",
      sort: "name",
      page: 2,
    });
    expect(toQuery(state)).toBe(query);
    expect(toQuery(parseBrowse({ mode: "nope", category: "x", page: "-3" }))).toBe("");
  });
});

describe("browse", () => {
  it("filters by mode, category and search", () => {
    const rent = browse(PRODUCTS, parseBrowse({ mode: "rent" }));
    expect(rent.results.length).toBeGreaterThan(0);
    expect(rent.results.every((p) => p.modes.includes("rent"))).toBe(true);

    const led = browse(PRODUCTS, parseBrowse({ category: "led-screens" }));
    expect(led.results.every((p) => p.categoryKey === "led-screens")).toBe(true);

    const found = browse(PRODUCTS, parseBrowse({ q: "4.8mm" }));
    expect(found.results.map((p) => p.id)).toContain("stadium-outdoor-led");
  });

  it("pages and clamps the page number", () => {
    const first = browse(PRODUCTS, parseBrowse({}));
    expect(first.items.length).toBeLessThanOrEqual(PAGE_SIZE);
    expect(first.from).toBe(1);
    expect(browse(PRODUCTS, parseBrowse({ page: "999" })).page).toBe(first.pageCount);
  });
});

describe("card specs", () => {
  it("shows three short specs", () => {
    const led = PRODUCTS.find((p) => p.id === "p29-led-screen")!;
    expect(keySpecs(led).map((s) => s.label)).toEqual([
      "Pixel Pitch",
      "Refresh Rate",
      "Brightness",
    ]);
    const outdoor = PRODUCTS.find((p) => p.id === "stadium-outdoor-led")!;
    expect(keySpecs(outdoor).map((s) => s.label)).toEqual([
      "Ingress Rating",
      "Brightness",
      "Pixel Pitch",
    ]);
    expect(shortValue("5,000W Rated / 6,000W Peak")).toBe("5,000W");
    expect(shortValue("IP65 Front & Rear")).toBe("IP65");
    expect(shortValue("2.5 mm")).toBe("2.5 mm");
  });
});
