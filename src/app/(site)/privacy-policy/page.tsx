import type { Metadata } from "next";
import { PrivacyPolicy } from "@/views/PrivacyPolicy";

export const metadata: Metadata = {
  title: "Privacy Policy — Mashariki Life",
  description: "How Mashariki Life collects, uses and protects personal information.",
  openGraph: {
    title: "Privacy Policy — Mashariki Life",
    description: "How Mashariki Life collects, uses and protects personal information.",
    type: "website",
    siteName: "Mashariki Life",
  },
};

export default function Page() {
  return <PrivacyPolicy />;
}
