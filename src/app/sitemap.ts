import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/lib/products-data";
import { SITE_URL } from "@/lib/seo";

// Public pages, most important first. Product pages are added from the catalogue.
const PAGES: [path: string, priority: number][] = [
  ["/", 1],
  ["/led-displays", 0.9],
  ["/products", 0.9],
  ["/solutions", 0.8],
  ["/projects", 0.8],
  ["/about", 0.7],
  ["/contact", 0.7],
  ["/companies", 0.5],
  ["/mashariki-groove", 0.5],
  ["/partners", 0.4],
  ["/news", 0.4],
  ["/careers", 0.4],
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PAGES.map(([path, priority]) => ({ url: `${SITE_URL}${path}`, priority })),
    ...PRODUCTS.map((product) => ({
      url: `${SITE_URL}/products/${encodeURIComponent(product.id)}`,
      priority: 0.6,
      images: [`${SITE_URL}${encodeURI(product.image).replace(/&/g, "&amp;")}`],
    })),
  ];
}
