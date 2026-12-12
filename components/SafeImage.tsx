"use client";

import React, { useState } from "react";
import Image from "next/image";

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackSrc?: string;
  priority?: boolean;
}

const DEFAULT_FALLBACK = "/images/brass-fallback.svg";

export function SafeImage({
  src,
  alt,
  className = "",
  fallbackSrc = DEFAULT_FALLBACK,
  priority = false,
}: SafeImageProps) {
  const [imgSrc, setImgSrc] = useState(src);
  const [hasError, setHasError] = useState(false);

  const handleError = () => {
    if (!hasError) {
      setHasError(true);
      setImgSrc(fallbackSrc);
    }
  };

  return (
    <Image
      src={imgSrc}
      alt={alt}
      width={900}
      height={750}
      unoptimized
      priority={priority}
      onError={handleError}
      className={className}
    />
  );
}
