// Brands shown in "Authorised brands" on the home page.
//
// To add a logo: put the brand's official file (SVG preferred, trimmed) in public/brands/ and set
// `logo`, for example "/brands/skyworth.svg". Until then the tile shows the name as text.
// `logoDark` is the brand's own white or one-colour version. `scale` (0.8 to 1.2) evens out
// wordmarks that look too big or small. A tile becomes a link only when `url` is set.
export type Brand = {
  name: string;
  logo?: string;
  logoDark?: string;
  scale?: number;
  url?: string;
  row: 1 | 2;
  order: number;
};

export const BRANDS: Brand[] = [
  { name: "SKYWORTH", row: 1, order: 1 },
  { name: "LONGi", row: 1, order: 2 },
  { name: "Megatank", row: 1, order: 3 },
  { name: "HJL · HG Power", row: 1, order: 4 },
  { name: "LUX Lighting", row: 1, order: 5 },
  { name: "LEDVANCE", row: 1, order: 6 },
  { name: "THORN", row: 2, order: 1 },
  { name: "OPPLE", row: 2, order: 2 },
  { name: "NVC Lighting", row: 2, order: 3 },
  { name: "Huati", row: 2, order: 4 },
  { name: "Esquare", row: 2, order: 5 },
  { name: "HOENERGY", row: 2, order: 6 },
];
