import type { Metadata } from "next";
import { JsonLd } from "@/components/site/JsonLd";
import { PRODUCTS } from "@/lib/products-data";
import { absoluteUrl, seo } from "@/lib/seo";
import { ProductsPage } from "@/views/Products";

export const metadata: Metadata = seo({
  title: "Lamps, Solar, LED Screens & Bathroom Vanities — Buy or Rent in Rwanda | Mashariki Life",
  description:
    "Buy or rent in Kigali: pendant, table and floor lamps, street and landscape lights, LED display screens, solar panels, inverters and batteries, stage lights, bathroom vanities and laundry cabinets. Delivery across East Africa.",
  path: "/products",
  image: "/images/indoor-lamps.jpg",
});

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function Page({ searchParams }: Props) {
  const params = await searchParams;
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Mashariki Life products",
          numberOfItems: PRODUCTS.length,
          itemListElement: PRODUCTS.map((product, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: product.name,
            url: absoluteUrl(`/products/${product.id}`),
          })),
        }}
      />
      <ProductsPage params={params} />
    </>
  );
}
