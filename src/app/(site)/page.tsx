import type { Metadata } from "next";
import { JsonLd } from "@/components/site/JsonLd";
import { ORGANIZATION_LD, seo, WEBSITE_LD } from "@/lib/seo";
import { Index } from "@/views/Home";

export const metadata: Metadata = seo({
  title: "Mashariki Life (Thinda & Thinko) — Solar, Lighting & Home Products in Rwanda",
  description:
    "Mashariki Life, formed by Thinda and Thinko, is a one-stop for green energy and better home in Kigali, Rwanda: solar panels, energy storage, lamps, LED screens, doors, bathroom vanities and new energy vehicles.",
  path: "/",
});

export default function Page() {
  return (
    <>
      <JsonLd data={ORGANIZATION_LD} />
      <JsonLd data={WEBSITE_LD} />
      <Index />
    </>
  );
}
