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
  successIconSrc,
  animated = false,
}: FrontCardProps) {
  return (
    <article
      className={`relative flex aspect-card w-full min-w-0 flex-col overflow-visible bg-surface p-4 pt-6 shadow-card rounded-card sm:p-6 lg:pt-6 ${
        animated ? "dc-anim-ready" : "opacity-0"
      }`}
      aria-label={brandName}
    >
      <span
        className={`absolute left-0 top-0 z-10 size-10 min-h-9 max-h-12 min-w-9 max-w-12 -translate-x-1/4 -translate-y-1/3 lg:hidden ${
          animated ? "dc-hop-up" : "opacity-0"
        }`}
        aria-hidden
      >
        <FillImage
          src={successIconSrc}
          alt=""
          sizes="48px"
          className="size-full min-h-9 max-h-12 min-w-9 max-w-12"
        />
      </span>

      <header className="flex min-w-0 flex-1 items-start justify-end">
        <FillImage
          src={logoSrc}
          alt={logoAlt}
          preload
          sizes="(max-width: 640px) 112px, 160px"
          className="h-5 w-28 max-h-8 max-w-full min-h-4 min-w-16 sm:h-6 sm:w-32"
        />
      </header>

      <h2 className="mt-4 min-w-0 whitespace-pre-line text-xl font-bold leading-snugger tracking-tight text-brand sm:mt-3 sm:text-2xl">
        {headline}
      </h2>
    </article>
  );
}

export const FrontCard = memo(FrontCardBase);