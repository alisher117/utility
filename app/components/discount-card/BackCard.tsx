"use client";

import { memo } from "react";

import { FillImage } from "./FillImage";
import type { BackCardAttrs } from "./types";

type BackCardProps = BackCardAttrs & {
  animated?: boolean;
};

function BackCardBase({
  brandName,
  logoSrc,
  logoAlt,
  employeeLabel,
  qrSrc,
  qrAlt,
  website,
  phone,
  email,
  disclaimer,
  animated = false,
}: BackCardProps) {
  const websiteHref = website.startsWith("http")
    ? website
    : `https://${website}`;

  return (
    <article
      className={`relative flex aspect-card w-full flex-col bg-surface p-6 shadow-card rounded-card ${
        animated ? "dc-anim-ready-delay" : "opacity-0"
      }`}
      aria-label={`${brandName} ${employeeLabel}`}
    >
      <header className="flex flex-1 items-start justify-between gap-3">
        <h2 className="flex items-center gap-2 pt-0.5 text-sm font-semibold text-foreground">
          <span
            className="flex size-7 min-h-6 max-h-8 min-w-6 max-w-8 shrink-0 items-center justify-center"
            aria-hidden
          >
            <FillImage
              src="/discount-card/icon-user.svg"
              alt=""
              sizes="20px"
              className="size-3.5 min-h-3 max-h-4 min-w-3 max-w-4"
            />
          </span>
          {employeeLabel}
        </h2>

        <div className="flex flex-col items-end gap-2">
          <FillImage
            src={logoSrc}
            alt={logoAlt}
            sizes="160px"
            className="h-6 w-32 min-h-5 max-h-8 min-w-28 max-w-40"
          />
          <figure className="m-0 rounded-lg border border-brand p-0.5">
            <FillImage
              src={qrSrc}
              alt={qrAlt}
              sizes="80px"
              className="size-16 min-h-14 max-h-20 min-w-14 max-w-20"
            />
          </figure>
        </div>
      </header>

      <footer className="mt-3">
        <address className="flex items-center justify-between gap-2 rounded-full bg-brand px-3 py-2 text-2xs not-italic leading-none text-surface">
          <a
            href={websiteHref}
            className="flex min-w-0 items-center gap-1.5 hover:underline"
            rel="noopener noreferrer"
            target="_blank"
          >
            <FillImage
              src="/discount-card/icon-globe.svg"
              alt=""
              sizes="16px"
              className="size-3 min-h-2.5 max-h-3.5 min-w-2.5 max-w-3.5"
            />
            <span className="truncate">{website}</span>
          </a>
          <span className="h-3 w-px shrink-0 bg-surface/40" aria-hidden />
          <a
            href={`tel:${phone.replace(/\s+/g, "")}`}
            className="flex min-w-0 items-center gap-1.5 hover:underline"
          >
            <FillImage
              src="/discount-card/icon-phone-white.svg"
              alt=""
              sizes="16px"
              className="size-3 min-h-2.5 max-h-3.5 min-w-2.5 max-w-3.5"
            />
            <span className="truncate">{phone}</span>
          </a>
          <span className="h-3 w-px shrink-0 bg-surface/40" aria-hidden />
          <a
            href={`mailto:${email}`}
            className="flex min-w-0 items-center gap-1.5 hover:underline"
          >
            <FillImage
              src="/discount-card/icon-mail-white.svg"
              alt=""
              sizes="16px"
              className="size-3 min-h-2.5 max-h-3.5 min-w-2.5 max-w-3.5"
            />
            <span className="truncate">{email}</span>
          </a>
        </address>

        <p className="mt-2.5 text-center text-2xs leading-snug text-muted">
          {disclaimer}
        </p>
      </footer>
    </article>
  );
}

export const BackCard = memo(BackCardBase);
