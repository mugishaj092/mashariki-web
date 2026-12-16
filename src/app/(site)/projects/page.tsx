import type { Metadata } from "next";
import { seo } from "@/lib/seo";
import { Projects } from "@/views/Projects";

export const metadata: Metadata = seo({
  title: "Thinda — Landscape Lighting in Rwanda | Mashariki Life",
  description:
    "Thinda (Thinda Co., Ltd), part of Mashariki Life, is a landscape lighting company in Rwanda: urban nightscape, road and architectural lighting design, supply, construction and maintenance, with completed landmark projects.",
  path: "/projects",
  image: "/images/urban-night-waterfront.jpg",
});

type Props = { searchParams: Promise<{ q?: string | string[] }> };

export default async function Page({ searchParams }: Props) {
  const { q } = await searchParams;
  return <Projects q={typeof q === "string" ? q : ""} />;
}
