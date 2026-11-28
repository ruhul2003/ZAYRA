"use client";

import { useState } from "react";

export default function ProductImage({
  src,
  alt,
  className = "",
  fallbackTitle = "ZAYRA",
}) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-sand via-alabaster to-sand-dark text-charcoal ${className}`}
      >
        <span className="font-serif text-2xl tracking-[0.25em] uppercase">{fallbackTitle}</span>
        <span className="mt-1 text-[10px] tracking-[0.2em] uppercase text-stone">
          Atelier Archive
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
      className={`${className} transition-opacity duration-500 ${
        loaded ? "opacity-100" : "opacity-85"
      }`}
    />
  );
}
