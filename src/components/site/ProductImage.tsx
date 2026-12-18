"use client";

import { useState, useEffect } from "react";
import { SiteImage } from "@/components/site/SiteImage";

export function ProductImage({
  src,
  alt,
  className = "",
  label,
  fit = "cover",
}: {
  src?: string;
  alt: string;
  className?: string;
  label?: string;
  fit?: "cover" | "contain";
}) {
  const fallbackSrc = "/images/landscape_plaza.jpg";
  const [imgSrc, setImgSrc] = useState(src || fallbackSrc);

  useEffect(() => {
    setImgSrc(src || fallbackSrc);
  }, [src]);

  return (
    <SiteImage
      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
      src={imgSrc}
      alt={alt || label || "Project item"}
      loading="lazy"
      onError={() => {
        if (imgSrc !== fallbackSrc) {
          setImgSrc(fallbackSrc);
        }
      }}
      className={`h-full w-full ${fit === "contain" ? "object-contain" : "object-cover"} ${className}`}
    />
  );
}
