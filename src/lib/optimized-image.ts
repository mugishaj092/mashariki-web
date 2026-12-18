// Finds the resized copies of a public/ image (made by scripts/optimize-images.mjs).
import manifest from "./image-manifest.json";

interface Entry {
  w: number;
  h: number;
  hash: string;
  widths: number[];
}

const entries = manifest as Record<string, Entry>;

export interface OptimizedImage {
  /** A mid-size copy, for browsers that ignore srcSet. */
  src: string;
  srcSet: string;
  /** The original's size, so the browser can reserve the right space. */
  width: number;
  height: number;
}

/** Returns null for images without copies (small files, remote and uploaded images). */
export function optimizedImage(src: string | undefined): OptimizedImage | null {
  const entry = src ? entries[src] : undefined;
  if (!src || !entry) return null;
  const base = src.slice(0, src.lastIndexOf("."));
  const url = (w: number) => `/_opt${base}.${entry.hash}-${w}.webp`;
  const mid = entry.widths.find((w) => w >= 960) ?? entry.widths[entry.widths.length - 1];
  return {
    src: url(mid),
    srcSet: entry.widths.map((w) => `${url(w)} ${w}w`).join(", "),
    width: entry.w,
    height: entry.h,
  };
}

/** `src`, `srcSet` and `sizes` to spread onto an <img> that cannot be a <SiteImage> (e.g. motion.img). */
export function imageAttrs(src: string, sizes = "100vw") {
  const optimized = optimizedImage(src);
  return optimized
    ? {
        src: optimized.src,
        srcSet: optimized.srcSet,
        sizes,
        width: optimized.width,
        height: optimized.height,
      }
    : { src };
}
