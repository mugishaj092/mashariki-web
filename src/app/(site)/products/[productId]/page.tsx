import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/site/JsonLd";
import { PRODUCTS, type ProductItem } from "@/lib/products-data";
import { absoluteUrl, seo, SITE_NAME, SITE_URL } from "@/lib/seo";
import { ProductPage } from "@/views/Product";

type Props = { params: Promise<{ productId: string }> };

const findProduct = (id: string) => PRODUCTS.find((p) => p.id === id);

const photosOf = (product: ProductItem) =>
  product.gallery?.length ? product.gallery : [product.image];

const shorten = (text: string, max: number) =>
  text.length <= max ? text : `${text.slice(0, max - 1).trimEnd()}…`;

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ productId: product.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = findProduct((await params).productId);
  if (!product) return {};
  // Next.js has no "product" Open Graph type, so the page renders that tag itself.
  return seo({
    title: `${product.name} — ${product.category} in Rwanda | ${SITE_NAME}`,
    description: shorten(
      `${product.tagline}. ${product.description} Available from ${SITE_NAME} in Kigali, Rwanda.`,
      300,
    ),
    path: `/products/${product.id}`,
    image: photosOf(product)[0],
    website: false,
  });
}

export default async function Page({ params }: Props) {
  const product = findProduct((await params).productId);
  if (!product) notFound();
  const related = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category,
  ).slice(0, 4);
  const url = absoluteUrl(`/products/${product.id}`);

  return (
    <>
      <meta property="og:type" content="product" />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.name,
          alternateName: product.nameZh,
          description: product.description,
          category: product.category,
          sku: product.id,
          image: photosOf(product).map(absoluteUrl),
          url,
          brand: { "@type": "Brand", name: SITE_NAME },
          additionalProperty: product.specs.map((spec) => ({
            "@type": "PropertyValue",
            name: spec.label,
            value: spec.value,
          })),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: "Products", item: absoluteUrl("/products") },
            { "@type": "ListItem", position: 3, name: product.name, item: url },
          ],
        }}
      />
      {/* Keyed so the photo picker resets when moving between products. */}
      <ProductPage key={product.id} product={product} related={related} />
    </>
  );
}
