import type { Metadata } from "next";
import { Careers } from "@/views/Careers";

export const metadata: Metadata = {
  title: "Careers — Mashariki Life",
  description:
    "Join Mashariki Life — engineering, design, sales, operations and creative roles across Africa.",
  openGraph: {
    title: "Careers — Mashariki Life",
    description: "Build the future of energy, lighting and premium living from the East.",
    type: "website",
    siteName: "Mashariki Life",
  },
};

export default function Page() {
  return <Careers />;
}
