// @vitest-environment node
import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { CATALOG_PRODUCTS } from "@/lib/catalog-products";

const CJK = /[㐀-鿿]/;
const publicFile = (url: string) => join(process.cwd(), "public", url);

describe("catalogue products", () => {
  it("contains every catalogue model exactly once", () => {
    const ids = CATALOG_PRODUCTS.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);

    // 8001-8059 vanities and 9301-9314 laundry cabinets
    for (let model = 8001; model <= 8059; model++) expect(ids).toContain(`cabinet-${model}`);
    for (let model = 9301; model <= 9314; model++) expect(ids).toContain(`cabinet-${model}`);
    expect(ids.filter((id) => id.startsWith("lamp-"))).toHaveLength(51);
    for (let model = 1; model <= 57; model++) {
      expect(ids).toContain(`door-yj-${String(model).padStart(3, "0")}`);
    }
    expect(ids.filter((id) => id.startsWith("door-"))).toHaveLength(57);
  });

  it("points every product at image files that exist", () => {
    for (const product of CATALOG_PRODUCTS) {
      const images = [product.image, ...(product.gallery ?? [])];
      expect(images[0], product.id).toBe(product.gallery?.[0]);
      for (const image of images) {
        expect(existsSync(publicFile(image)), `${product.id}: ${image}`).toBe(true);
      }
    }
  });

  it("uses each photo for one product only", () => {
    const owners = new Map<string, string>();
    // Shared on purpose: the colour card reuses three finish close-ups.
    const shared = new Set(["rock-slab-finish-color-card-110"]);
    for (const product of CATALOG_PRODUCTS) {
      if (shared.has(product.id)) continue;
      for (const image of product.gallery ?? [product.image]) {
        expect(owners.get(image), `${image} used by ${owners.get(image)} and ${product.id}`).toBe(
          undefined,
        );
        owners.set(image, product.id);
      }
    }
  });

  it("has complete English and Chinese text", () => {
    for (const product of CATALOG_PRODUCTS) {
      const english = [
        product.name,
        product.tagline,
        product.description,
        product.category,
        ...product.features,
        ...product.specs.flatMap((s) => [s.label, s.value]),
      ];
      const chinese = [
        product.nameZh,
        product.taglineZh,
        product.descriptionZh,
        product.categoryZh,
        ...product.featuresZh,
        ...product.specs.flatMap((s) => [s.labelZh, s.valueZh]),
      ];
      for (const text of [...english, ...chinese]) {
        expect(text, product.id).toBeTruthy();
        expect(text, product.id).not.toMatch(/undefined|null|NaN/);
      }
      for (const text of english) expect(text, `${product.id}: "${text}"`).not.toMatch(CJK);
      expect(product.nameZh, product.id).toMatch(CJK);
      expect(product.features.length, product.id).toBe(product.featuresZh.length);

      const labels = product.specs.map((s) => s.label);
      expect(new Set(labels).size, `${product.id} duplicate spec label`).toBe(labels.length);
    }
  });
});
