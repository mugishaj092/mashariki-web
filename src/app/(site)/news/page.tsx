import type { Metadata } from "next";
import { News } from "@/views/News";

export const metadata: Metadata = {
  title: "News & Media — Mashariki Life",
  description: "Latest announcements, project updates and press from Mashariki Life.",
  openGraph: {
    title: "News & Media — Mashariki Life",
    description: "Project launches, partnerships and press updates.",
    type: "website",
    siteName: "Mashariki Life",
  },
};

export default function Page() {
  return <News />;
}
