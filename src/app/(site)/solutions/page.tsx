import type { Metadata } from "next";
import { seo } from "@/lib/seo";
import { Solutions } from "@/views/Solutions";

export const metadata: Metadata = seo({
  title: "Thinko Green Energy — Solar, Energy Storage & EV Charging in Rwanda | Mashariki Life",
  description:
    "Thinko Green Energy Technology (新科绿能), part of Mashariki Life, provides solar PV, energy storage and EV charging solutions for homes and businesses in Rwanda, with completed projects in Kenya and Zambia.",
  path: "/solutions",
  image: "/images/green-energy-solar.jpg",
});

export default function Page() {
  return <Solutions />;
}
