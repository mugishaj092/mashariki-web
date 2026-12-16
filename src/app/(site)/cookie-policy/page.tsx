import type { Metadata } from "next";
import { CookiePolicy } from "@/views/CookiePolicy";

export const metadata: Metadata = {
  title: "Cookie Policy — Mashariki Life",
  description: "How Mashariki Life uses and manages website cookies.",
  openGraph: {
    title: "Cookie Policy — Mashariki Life",
    description: "How Mashariki Life uses and manages website cookies.",
    type: "website",
    siteName: "Mashariki Life",
  },
};

export default function Page() {
  return <CookiePolicy />;
}
