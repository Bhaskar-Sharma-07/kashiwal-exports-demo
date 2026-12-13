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
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const imgSrc = failedSrc === src ? fallbackSrc : src;
  const handleError = () => setFailedSrc(src);

  return (
    <Image
      key={src}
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
