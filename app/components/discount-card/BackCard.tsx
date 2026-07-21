"use client";

import Image from "next/image";
import { memo } from "react";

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
      className={`relative flex aspect-[1.586/1] w-full flex-col bg-surface p-5 shadow-card rounded-card ${
        animated ? "dc-anim-ready-delay" : "opacity-0"
      }`}
      aria-label={`${brandName} ${employeeLabel}`}
    >
      <header className="flex flex-1 items-start justify-between gap-3">
        <h2 className="flex items-center gap-2 pt-0.5 text-sm font-semibold text-foreground">
          <span
            className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand"
            aria-hidden
          >
            <Image
              src="/discount-card/icon-user.svg"
              alt=""
              width={14}
              height={14}
            />
          </span>
          {employeeLabel}
        </h2>

        <div className="flex flex-col items-end gap-2">
          <Image
            src={logoSrc}
            alt={logoAlt}
            width={130}
            height={27}
            className="h-[22px] w-auto"
          />
          <figure className="m-0">
            <Image
              src={qrSrc}
              alt={qrAlt}
              width={78}
              height={78}
              className="rounded-[4px] border border-brand p-[3px]"
            />
          </figure>
        </div>
      </header>

      <footer className="mt-3">
        <address className="flex items-center justify-between gap-2 rounded-full bg-brand px-3 py-2 text-[11px] not-italic leading-none text-surface">
          <a
            href={websiteHref}
            className="flex min-w-0 items-center gap-1.5 hover:underline"
            rel="noopener noreferrer"
            target="_blank"
          >
            <Image
              src="/discount-card/icon-globe.svg"
              alt=""
              width={12}
              height={12}
              className="shrink-0"
            />
            <span className="truncate">{website}</span>
          </a>
          <span className="h-3 w-px shrink-0 bg-surface/40" aria-hidden />
          <a
            href={`tel:${phone.replace(/\s+/g, "")}`}
            className="flex min-w-0 items-center gap-1.5 hover:underline"
          >
            <Image
              src="/discount-card/icon-phone-white.svg"
              alt=""
              width={12}
              height={12}
              className="shrink-0"
            />
            <span className="truncate">{phone}</span>
          </a>
          <span className="h-3 w-px shrink-0 bg-surface/40" aria-hidden />
          <a
            href={`mailto:${email}`}
            className="flex min-w-0 items-center gap-1.5 hover:underline"
          >
            <Image
              src="/discount-card/icon-mail-white.svg"
              alt=""
              width={12}
              height={12}
              className="shrink-0"
            />
            <span className="truncate">{email}</span>
          </a>
        </address>

        <p className="mt-2.5 text-center text-[11px] leading-snug text-muted">
          {disclaimer}
        </p>
      </footer>
    </article>
  );
}

export const BackCard = memo(BackCardBase);
