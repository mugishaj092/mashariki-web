import type { Metadata } from "next";
import { seo } from "@/lib/seo";
import { Companies } from "@/views/Companies";

export const metadata: Metadata = seo({
  title: "Our Companies — Thinda, Thinko & Mashariki Groove | Mashariki Life",
  description:
    "Mashariki Life brings together Thinda (landscape lighting) and Thinko (green energy), with Mashariki Groove as its hospitality venue in Kigali.",
  path: "/companies",
});

export default function Page() {
  return <Companies />;
}
