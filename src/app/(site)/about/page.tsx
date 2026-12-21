import type { Metadata } from "next";
import { JsonLd } from "@/components/site/JsonLd";
import { ORGANIZATION_LD, seo } from "@/lib/seo";
import { About } from "@/views/About";

export const metadata: Metadata = seo({
  title: "About Mashariki Life — Green Energy, Landscape Lighting & Quality Home",
  description:
    "Mashariki Life is a comprehensive green industry service provider rooted in Rwanda and serving the eight countries of East Africa, formed by Thinda and Thinko.",
  path: "/about",
  image: "/images/hq-building.jpg",
});

export default function Page() {
  return (
    <>
      <JsonLd data={ORGANIZATION_LD} />
      <About />
    </>
  );
}
