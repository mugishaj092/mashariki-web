import type { Metadata } from "next";
import { seo } from "@/lib/seo";
import { Partners } from "@/views/Partners";

export const metadata: Metadata = seo({
  title: "Authorized Brands — Mashariki Life",
  description:
    "Mashariki Life holds official authorizations from leading brands for solar PV and energy storage systems, new energy vehicles, and indoor and outdoor lighting fixtures.",
  path: "/partners",
});

export default function Page() {
  return <Partners />;
}
