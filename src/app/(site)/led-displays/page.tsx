import type { Metadata } from "next";
import { JsonLd } from "@/components/site/JsonLd";
import { getLedSpecs } from "@/lib/led";
import { absoluteUrl, SITE_URL, seo } from "@/lib/seo";
import { PRODUCTS } from "@/lib/products-data";
import { LedDisplays } from "@/views/LedDisplays";

export const metadata: Metadata = seo({
  title: "LED Screen Rental & Sales in Kigali, Rwanda | Mashariki Life",
  description:
    "Rent indoor and outdoor LED screens for concerts, conferences, weddings and sports in Rwanda — or buy one for your business. Delivery, setup and on-site technicians.",
  path: "/led-displays",
  image: "/images/led-outdoor-screen.jpg",
});

export default function Page() {
  const specs = getLedSpecs();
  const provider = { "@id": `${SITE_URL}/#organization` };
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "LED screen rental",
    name: "Indoor & outdoor LED screen rental and sales",
    areaServed: "Rwanda",
    provider,
    url: absoluteUrl("/led-displays"),
  };
  const products = [specs.indoor.id, specs.outdoor.id].flatMap((id) => {
    const p = PRODUCTS.find((x) => x.id === id);
    if (!p) return [];
    return [
      {
        "@context": "https://schema.org",
        "@type": "Product",
        name: p.name,
        description: p.description,
        image: absoluteUrl(p.image),
        url: absoluteUrl(`/products/${p.id}`),
        brand: provider,
      },
    ];
  });
  return (
    <>
      <JsonLd data={service} />
      {products.map((p) => (
        <JsonLd key={p.name} data={p} />
      ))}
      <LedDisplays />
    </>
  );
}
