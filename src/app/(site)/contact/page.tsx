import type { Metadata } from "next";
import { seo } from "@/lib/seo";
import { Contact } from "@/views/Contact";

export const metadata: Metadata = seo({
  title: "Contact Mashariki Life — Showroom at KN 89 St, Kigali, Rwanda",
  description:
    "Visit the Mashariki Life showroom at KN 89 St, No. 19, Muhima, Kigali, or call +250 799 900 990 for solar, lighting and home products.",
  path: "/contact",
});

export default function Page() {
  return <Contact />;
}
