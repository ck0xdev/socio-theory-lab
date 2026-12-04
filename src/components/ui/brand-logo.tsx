"use client";

import Image from "next/image";
import { useState } from "react";

type BrandLogoProps = {
  wrapperClassName: string;
  fallbackText: string;
  alt: string;
  size: number;
  priority?: boolean;
};

export function BrandLogo({
  wrapperClassName,
  fallbackText,
  alt,
  size,
  priority = false,
}: BrandLogoProps) {
  const [failed, setFailed] = useState(false);

  return (
    <span className={`${wrapperClassName}${failed ? " has-fallback" : ""}`}>
      <Image
        src="/assets/logo.png"
        alt={alt}
        width={size}
        height={size}
        priority={priority}
        loading={priority ? undefined : "lazy"}
        onError={() => setFailed(true)}
      />
      <span className="logo-fallback" aria-hidden="true">
        {fallbackText}
      </span>
    </span>
  );
}
