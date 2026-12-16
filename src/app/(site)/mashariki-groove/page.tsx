import type { Metadata } from "next";
import { seo } from "@/lib/seo";
import { MasharikiGroove } from "@/views/MasharikiGroove";

export const metadata: Metadata = seo({
  title: "Mashariki Groove — Garden Lounge & Bar in Kigali | Mashariki Life",
  description:
    "Mashariki Groove is a garden lounge in Kigali: a giant tree wrapped in lights, a container bar with craft beer on tap, live matches on a big LED screen and private garden tents.",
  path: "/mashariki-groove",
  image: "/groove/screen-night.jpg",
});

export default function Page() {
  return <MasharikiGroove />;
}
