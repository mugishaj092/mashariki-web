"use client";

import { useState, useEffect } from "react";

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
    <img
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
