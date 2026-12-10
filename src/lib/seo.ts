// Search-engine and link-preview tags shared by the public pages.

export const SITE_URL = "https://masharikilife.com";
export const SITE_NAME = "Mashariki Life";
const DEFAULT_IMAGE = "/images/hq-building.jpg";

export const absoluteUrl = (path: string) =>
  path.startsWith("http") ? path : `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`;

/** Title, description, canonical address and social preview for one page. */
export function seo({
  title,
  description,
  path,
  image = DEFAULT_IMAGE,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "product";
}) {
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: url },
      { property: "og:image", content: imageUrl },
      { property: "og:site_name", content: SITE_NAME },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: imageUrl },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

/** A schema.org block for the page head. */
export const jsonLd = (data: Record<string, unknown>) => ({
  type: "application/ld+json",
  children: JSON.stringify(data),
});

/** The company as search engines should understand it: a store in Kigali. */
export const ORGANIZATION_LD = {
  "@context": "https://schema.org",
  "@type": "Store",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  alternateName: [
    "MasharikiLife",
    "Mashariki Life Rwanda",
    "Mashariki Life Group",
    "masharikilife.com",
  ],
  slogan: "New Life from the East",
  description:
    "One-stop for green energy and better home in Rwanda: solar panels, energy storage, lighting fixtures, LED display screens, bathroom vanities, building materials and new energy vehicles.",
  url: SITE_URL,
  logo: absoluteUrl("/brand-logo.png"),
  image: absoluteUrl(DEFAULT_IMAGE),
  telephone: "+250795844021",
  email: "thindacoltd@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "KN 89 St, No. 19, Muhima",
    addressLocality: "Kigali",
    addressRegion: "Nyarugenge",
    addressCountry: "RW",
  },
  areaServed: ["Rwanda", "East Africa"],
  hasMap: "https://maps.app.goo.gl/ui2Ue5inixXUDiXMA",
  // Thinda and Thinko merged to form Mashariki Life; naming them here lets a search
  // for either company lead to this site.
  subOrganization: [
    {
      "@type": "Organization",
      name: "Thinda",
      legalName: "THINDA CO., Ltd",
      alternateName: ["Thinda Co Ltd", "Thinda Rwanda"],
      description:
        "Thinda, part of Mashariki Life, is the landscape lighting company in Rwanda: lighting design, lighting fixtures and display screens, smart street lights, power supply and construction.",
      url: absoluteUrl("/projects"),
      logo: absoluteUrl("/brands/thinda-logo.png"),
      email: "thindacoltd@gmail.com",
      sameAs: [
        "https://x.com/Thinda_Coltd",
        "https://www.instagram.com/thinda_co.ltd/",
        "https://www.tiktok.com/@thinda.co.ltd",
        "https://www.linkedin.com/in/thinda-co-ltd-677855426",
        "https://www.facebook.com/profile.php?id=61573469716769",
      ],
    },
    {
      "@type": "Organization",
      name: "Thinko",
      legalName: "THINKO GREEN ENERGY TECHNOLOGY CO., LTD",
      alternateName: ["Thinko Green Energy", "Thinko Rwanda", "新科绿能"],
      description:
        "Thinko Green Energy Technology, part of Mashariki Life, provides solar PV, energy storage, new energy vehicles and charging equipment in Rwanda.",
      url: absoluteUrl("/solutions"),
      logo: absoluteUrl("/brands/thinko-logo.png"),
      email: "thinkocoltd@gmail.com",
    },
  ],
};

/** The site itself, with its names and the product search, for search engines. */
export const WEBSITE_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  alternateName: ["MasharikiLife", "Mashariki Life Rwanda", "Thinda", "Thinko"],
  url: SITE_URL,
  inLanguage: ["en", "zh-CN"],
  publisher: { "@id": `${SITE_URL}/#organization` },
  potentialAction: {
    "@type": "SearchAction",
    target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/products?q={search_term_string}` },
    "query-input": "required name=search_term_string",
  },
};
