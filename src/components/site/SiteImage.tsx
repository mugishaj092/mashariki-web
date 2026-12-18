import type { ImgHTMLAttributes } from "react";
import { optimizedImage } from "@/lib/optimized-image";

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "srcSet"> & {
  /** Above-the-fold images (the hero) load first instead of lazily. */
  priority?: boolean;
};

/**
 * A drop-in <img> that serves a resized WebP copy that fits the screen, straight from the static
 * files (no server work). Images without copies, such as uploads, render as a plain <img>.
 *
 * Pass `sizes` when the image is not full width, e.g. "(min-width: 1024px) 384px, 100vw";
 * without it the browser assumes the image fills the screen.
 */
export function SiteImage({ priority, src, sizes, loading, alt, onError, ...rest }: Props) {
  const optimized = typeof src === "string" ? optimizedImage(src) : null;

  return (
    <img
      {...rest}
      alt={alt}
      src={optimized?.src ?? src}
      srcSet={optimized?.srcSet}
      sizes={optimized ? (sizes ?? "100vw") : sizes}
      width={rest.width ?? optimized?.width}
      height={rest.height ?? optimized?.height}
      loading={loading ?? (priority || rest.fetchPriority === "high" ? "eager" : "lazy")}
      fetchPriority={rest.fetchPriority ?? (priority ? "high" : undefined)}
      decoding={rest.decoding ?? "async"}
      onError={(event) => {
        const img = event.currentTarget;
        // A missing copy falls back to the original; the caller's handler only sees real failures.
        if (optimized && img.currentSrc.includes("/_opt/")) {
          img.removeAttribute("srcset");
          img.src = String(src);
          return;
        }
        onError?.(event);
      }}
    />
  );
}
