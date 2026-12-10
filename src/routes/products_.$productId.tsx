import { useEffect, useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, ChevronRight, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/site/motion/Reveal";
import { PRODUCTS, WHATSAPP_NUMBER, type ProductItem } from "@/lib/products-data";
import { absoluteUrl, jsonLd, seo, SITE_NAME, SITE_URL } from "@/lib/seo";
import { track } from "@/lib/analytics";
import { useI18n } from "@/lib/i18n/i18n";

const photosOf = (product: ProductItem) =>
  product.gallery?.length ? product.gallery : [product.image];

const shorten = (text: string, max: number) =>
  text.length <= max ? text : `${text.slice(0, max - 1).trimEnd()}…`;

export const Route = createFileRoute("/products_/$productId")({
  loader: ({ params }) => {
    const product = PRODUCTS.find((p) => p.id === params.productId);
    if (!product) throw notFound();
    const related = PRODUCTS.filter(
      (p) => p.id !== product.id && p.category === product.category,
    ).slice(0, 4);
    return { product, related };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { product } = loaderData;
    const path = `/products/${product.id}`;
    const photos = photosOf(product);
    return {
      ...seo({
        title: `${product.name} — ${product.category} in Rwanda | ${SITE_NAME}`,
        description: shorten(
          `${product.tagline}. ${product.description} Available from ${SITE_NAME} in Kigali, Rwanda.`,
          300,
        ),
        path,
        image: photos[0],
        type: "product",
      }),
      scripts: [
        jsonLd({
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.name,
          alternateName: product.nameZh,
          description: product.description,
          category: product.category,
          sku: product.id,
          image: photos.map(absoluteUrl),
          url: absoluteUrl(path),
          brand: { "@type": "Brand", name: SITE_NAME },
          additionalProperty: product.specs.map((spec) => ({
            "@type": "PropertyValue",
            name: spec.label,
            value: spec.value,
          })),
        }),
        jsonLd({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: "Products", item: absoluteUrl("/products") },
            { "@type": "ListItem", position: 3, name: product.name, item: absoluteUrl(path) },
          ],
        }),
      ],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const { product, related } = Route.useLoaderData();
  const { language } = useI18n();
  const isZh = language === "zh";
  const photos = photosOf(product);
  const [active, setActive] = useState(0);

  useEffect(() => {
    setActive(0);
    track("product_view", product.name);
  }, [product.id, product.name]);

  const name = isZh ? product.nameZh : product.name;
  const category = isZh ? product.categoryZh : product.category;
  const features = isZh ? product.featuresZh : product.features;
  const whatsappText = encodeURIComponent(
    isZh
      ? `您好，我想咨询：${product.nameZh}（${product.id}）`
      : `Hello, I would like a quote for: ${product.name} (${product.id})`,
  );

  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 pt-10 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
        <Link to="/" className="hover:text-foreground">
          {isZh ? "首页" : "Home"}
        </Link>
        <ChevronRight className="h-3 w-3" />
        <Link to="/products" className="hover:text-foreground">
          {isZh ? "产品与设备" : "Products"}
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-foreground">{category}</span>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-14">
        <Reveal direction="left" distance={40}>
          <div className="overflow-hidden rounded-3xl border border-border/70 bg-card">
            <div className="aspect-[4/3] bg-secondary/30">
              <img
                src={photos[active]}
                alt={`${name} — ${category}`}
                className="h-full w-full object-contain p-3"
              />
            </div>
            {photos.length > 1 && (
              <div className="flex flex-wrap gap-2 border-t border-border/60 p-3">
                {photos.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`${name} ${i + 1}/${photos.length}`}
                    aria-pressed={i === active}
                    className={`h-16 w-20 overflow-hidden rounded-xl border-2 bg-secondary/30 transition ${
                      i === active
                        ? "border-emerald"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img src={src} alt="" loading="lazy" className="h-full w-full object-contain" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </Reveal>

        <Reveal direction="right" distance={40} delay={0.08}>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald">{category}</p>
          <h1 className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-4xl">
            {name}
          </h1>
          <p className="mt-3 text-base text-muted-foreground">
            {isZh ? product.taglineZh : product.tagline}
          </p>
          <p className="mt-5 text-sm leading-7 text-foreground/90 sm:text-base">
            {isZh ? product.descriptionZh : product.description}
          </p>

          {features.length > 0 && (
            <ul className="mt-6 space-y-2 text-sm">
              {features.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("whatsapp_click", product.name)}
              className="inline-flex items-center gap-2 rounded-full gradient-emerald px-6 py-3 text-sm font-semibold text-primary-foreground shadow-elegant transition hover:-translate-y-0.5"
            >
              <MessageCircle className="h-4 w-4" />
              {isZh ? "通过 WhatsApp 询价" : "Request a quote on WhatsApp"}
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-emerald"
            >
              {isZh ? "联系我们" : "Contact us"} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            {isZh
              ? "展厅地址：卢旺达基加利 Muhima，KN 89 St 19 号。"
              : "Showroom: KN 89 St, No. 19, Muhima, Kigali, Rwanda."}
          </p>
        </Reveal>
      </div>

      {product.specs.length > 0 && (
        <Reveal className="mt-14">
          <h2 className="font-display text-2xl font-semibold">
            {isZh ? "技术参数" : "Specifications"}
          </h2>
          <dl className="mt-5 grid overflow-hidden rounded-2xl border border-border/70 sm:grid-cols-2">
            {product.specs.map((spec) => (
              <div
                key={spec.label}
                className="flex justify-between gap-4 border-b border-border/50 bg-card px-4 py-3 text-sm"
              >
                <dt className="text-muted-foreground">{isZh ? spec.labelZh : spec.label}</dt>
                <dd className="text-right font-medium">{isZh ? spec.valueZh : spec.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      )}

      {related.length > 0 && (
        <Reveal className="mt-14">
          <h2 className="font-display text-2xl font-semibold">
            {isZh ? `更多${category}` : `More in ${category}`}
          </h2>
          <ul className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {related.map((item) => (
              <li key={item.id}>
                <Link
                  to="/products/$productId"
                  params={{ productId: item.id }}
                  className="group block overflow-hidden rounded-2xl border border-border/70 bg-card transition hover:border-emerald"
                >
                  <div className="aspect-[4/3] bg-secondary/30">
                    <img
                      src={item.image}
                      alt={isZh ? item.nameZh : item.name}
                      loading="lazy"
                      className="h-full w-full object-contain p-2 transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <p className="p-3 text-sm font-medium leading-snug">
                    {isZh ? item.nameZh : item.name}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      )}

      <Link
        to="/products"
        className="mt-12 inline-flex items-center gap-2 text-sm font-semibold text-emerald hover:underline"
      >
        <ArrowLeft className="h-4 w-4" /> {isZh ? "返回全部产品" : "Back to all products"}
      </Link>
    </div>
  );
}
