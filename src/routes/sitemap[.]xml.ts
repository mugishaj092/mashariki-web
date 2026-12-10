import { createFileRoute } from "@tanstack/react-router";
import { PRODUCTS } from "@/lib/products-data";
import { SITE_URL } from "@/lib/seo";

// Public pages, most important first. Product pages are added from the catalogue.
const PAGES: [path: string, priority: string][] = [
  ["/", "1.0"],
  ["/products", "0.9"],
  ["/solutions", "0.8"],
  ["/projects", "0.8"],
  ["/about", "0.7"],
  ["/contact", "0.7"],
  ["/companies", "0.5"],
  ["/mashariki-groove", "0.5"],
  ["/partners", "0.4"],
  ["/team", "0.4"],
  ["/news", "0.4"],
  ["/careers", "0.4"],
];

const escapeXml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const urls = [
          ...PAGES.map(
            ([path, priority]) =>
              `<url><loc>${SITE_URL}${path}</loc><priority>${priority}</priority></url>`,
          ),
          ...PRODUCTS.map(
            (product) =>
              `<url><loc>${SITE_URL}/products/${escapeXml(encodeURIComponent(product.id))}</loc>` +
              `<priority>0.6</priority>` +
              `<image:image><image:loc>${SITE_URL}${escapeXml(encodeURI(product.image))}</image:loc></image:image></url>`,
          ),
        ];
        const xml =
          `<?xml version="1.0" encoding="UTF-8"?>\n` +
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n` +
          `${urls.join("\n")}\n</urlset>\n`;
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
