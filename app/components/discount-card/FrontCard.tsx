"use client";

import { memo } from "react";

import { FillImage } from "./FillImage";
import type { FrontCardAttrs } from "./types";

type FrontCardProps = FrontCardAttrs & {
  animated?: boolean;
};

function FrontCardBase({
  brandName,
  logoSrc,
  logoAlt,
  headline,
  animated = false,
}: FrontCardProps) {
  return (
    <article
      className={`relative flex aspect-card w-full flex-col justify-between bg-surface p-6 shadow-card rounded-card ${
        animated ? "dc-anim-ready" : "opacity-0"
      }`}
      aria-label={brandName}
    >
      <header className="flex justify-end">
        <FillImage
          src={logoSrc}
          alt={logoAlt}
          preload
          sizes="160px"
          className="h-6 w-32 min-h-5 max-h-8 min-w-28 max-w-40"
        />
      </header>

      <h2 className="whitespace-pre-line text-2xl font-bold leading-snugger tracking-tight text-brand">
        {headline}
      </h2>
    </article>
  );
}

export const FrontCard = memo(FrontCardBase);
