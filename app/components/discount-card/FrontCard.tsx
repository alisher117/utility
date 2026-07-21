"use client";

import Image from "next/image";
import { memo } from "react";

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
      className={`relative flex aspect-[1.586/1] w-[357] flex-col justify-between bg-surface p-6 shadow-card rounded-card ${
        animated ? "dc-anim-ready" : "opacity-0"
      }`}
      aria-label={brandName}
    >
      <header className="flex justify-end">
        <Image
          src={logoSrc}
          alt={logoAlt}
          width={130}
          height={27}
          priority
          className="h-[22px] w-auto"
        />
      </header>

      <h2 className="whitespace-pre-line text-[1.5rem] font-bold leading-[1.12] tracking-tight text-brand">
        {headline}
      </h2>
    </article>
  );
}

export const FrontCard = memo(FrontCardBase);
