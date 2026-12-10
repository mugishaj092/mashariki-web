// @vitest-environment node
import { existsSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { BRAND_LOGOS, THINDA, THINKO, UNION } from "@/lib/brand-pages";
import { THINDA_PRODUCTS } from "@/lib/thinda-products";
import { PRODUCTS } from "@/lib/products-data";

const CJK = /[㐀-鿿]/;

// Walks the content tree and collects every { en, zh } pair and every image path.
function collect(node: unknown, texts: { en: string; zh: string }[], images: string[]) {
  if (typeof node === "string") {
    if (/\.(jpg|png)$/.test(node)) images.push(node);
    return;
  }
  if (Array.isArray(node)) {
    for (const item of node) collect(item, texts, images);
    return;
  }
  if (node && typeof node === "object") {
    const record = node as Record<string, unknown>;
    if (typeof record.en === "string" && typeof record.zh === "string") {
      texts.push({ en: record.en, zh: record.zh });
      return;
    }
    for (const value of Object.values(record)) collect(value, texts, images);
  }
}

describe("brand pages content", () => {
  const texts: { en: string; zh: string }[] = [];
  const images: string[] = [];
  collect({ BRAND_LOGOS, THINDA, THINKO, UNION }, texts, images);

  it("points at image files that exist", () => {
    expect(images.length).toBeGreaterThan(40);
    for (const image of images) {
      expect(existsSync(join(process.cwd(), "public", image)), image).toBe(true);
    }
  });

  it("has English and Chinese for every text", () => {
    expect(texts.length).toBeGreaterThan(100);
    for (const text of texts) {
      expect(text.en.trim(), text.zh).not.toBe("");
      expect(text.en, text.en).not.toMatch(CJK);
      expect(text.zh, text.en).toMatch(CJK);
    }
  });

  it("lists the projects from the company profile", () => {
    expect(THINDA.projects).toHaveLength(8);
    expect(THINDA.sports.items).toHaveLength(8);
    expect(THINDA.streets.items).toHaveLength(6);
    expect(THINKO.solutions).toHaveLength(3);
    expect(THINKO.cases).toHaveLength(4);
    const ids = [...THINDA.projects, ...THINKO.cases].map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("lists the Thinda products with real photos in both languages", () => {
    expect(THINDA_PRODUCTS).toHaveLength(6);
    for (const item of THINDA_PRODUCTS) {
      for (const photo of item.gallery ?? []) {
        expect(existsSync(join(process.cwd(), "public", photo)), photo).toBe(true);
      }
      expect(item.nameZh, item.id).toMatch(CJK);
      expect(item.features.length, item.id).toBe(item.featuresZh.length);
    }
  });

  it("gives every lighting product a filter category", () => {
    const lighting = PRODUCTS.filter((p) => /Light|Lamp|Display/.test(p.category));
    for (const item of lighting) expect(item.categoryKey, item.id).toBeTruthy();
  });

  it("shows every product photo once, never a logo", () => {
    for (const item of PRODUCTS) {
      const photos = item.gallery?.length ? item.gallery : [item.image];
      const hashes = photos.map((p) => {
        const file = join(process.cwd(), "public", decodeURI(p));
        expect(existsSync(file), `${item.id}: ${p}`).toBe(true);
        return createHash("md5").update(readFileSync(file)).digest("hex");
      });
      expect(new Set(hashes).size, `${item.id} repeats a photo`).toBe(hashes.length);
      for (const p of photos) expect(p, item.id).not.toMatch(/35\.png|emblem|logo/i);
    }
    // Reads every product photo from disk, so allow more than the default 5 seconds.
  }, 30_000);
});
