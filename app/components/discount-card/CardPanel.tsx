"use client";

import { memo } from "react";

import { FillImage } from "./FillImage";
import type { CardPanelAttrs } from "./types";

type CardPanelProps = CardPanelAttrs & {
  phone: string;
  email: string;
  animated?: boolean;
  isSaved?: boolean;
  isQrVisible?: boolean;
  onSaveToPhone?: () => void;
  onShowQr?: () => void;
  variant?: "contact" | "aside" | "full";
};

const btnClass =
  "flex min-h-11 w-full min-w-0 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-2.5 py-3 text-xs font-semibold text-brand transition-colors hover:bg-background sm:px-3 sm:text-sm";

const iconBoxClass =
  "size-4 min-h-3.5 max-h-5 min-w-3.5 max-w-5 shrink-0";

function ContactButtons({
  phone,
  email,
  callLabel,
  messageLabel,
  callIconSrc,
  messageIconSrc,
  animated,
}: Pick<
  CardPanelProps,
  | "phone"
  | "email"
  | "callLabel"
  | "messageLabel"
  | "callIconSrc"
  | "messageIconSrc"
  | "animated"
>) {
  return (
    <nav
      aria-label="Quick contact"
      className={`min-w-0 ${animated ? "dc-anim-ready-delay-2" : "opacity-0"}`}
    >
      <ul className="grid min-w-0 grid-cols-2 gap-2 sm:gap-3">
        <li className="min-w-0">
          <a
            href={`tel:${phone.replace(/\s+/g, "")}`}
            className={`${btnClass} shadow-card`}
          >
            <FillImage
              src={callIconSrc}
              alt=""
              sizes="20px"
              className={iconBoxClass}
            />
            {callLabel}
          </a>
        </li>
        <li className="min-w-0">
          <a href={`mailto:${email}`} className={`${btnClass} shadow-card`}>
            <FillImage
              src={messageIconSrc}
              alt=""
              sizes="20px"
              className={iconBoxClass}
            />
            {messageLabel}
          </a>
        </li>
      </ul>
    </nav>
  );
}

function CardPanelBase({
  phone,
  email,
  callLabel,
  messageLabel,
  callIconSrc,
  messageIconSrc,
  title,
  statusLabel,
  validTo,
  saveLabel,
  showQrLabel,
  hint,
  saveIconSrc,
  qrIconSrc,
  discountsTitle,
  discounts,
  partnersLabel,
  partnersCta,
  partnersHref,
  animated = false,
  isSaved = false,
  isQrVisible = false,
  onSaveToPhone,
  onShowQr,
  variant = "full",
}: CardPanelProps) {
  const showContact = variant === "contact" || variant === "full";
  const showAside = variant === "aside" || variant === "full";

  return (
    <>
      {showContact ? (
        <ContactButtons
          phone={phone}
          email={email}
          callLabel={callLabel}
          messageLabel={messageLabel}
          callIconSrc={callIconSrc}
          messageIconSrc={messageIconSrc}
          animated={animated}
        />
      ) : null}

      {showAside ? (
        <>
          <section
            aria-labelledby="card-actions-heading"
            className={`hidden min-w-0 bg-surface p-4 shadow-card rounded-card sm:p-6 lg:block ${
              animated ? "dc-anim-ready-delay-2" : "opacity-0"
            }`}
          >
            <header>
              <h3
                id="card-actions-heading"
                className="text-base font-bold text-foreground"
              >
                {title}
              </h3>
              <p className="mt-2 text-sm font-medium text-success">
                <strong className="font-medium">{statusLabel}</strong>
                {" · valid to "}
                <time dateTime={`20${validTo.slice(3)}-${validTo.slice(0, 2)}`}>
                  {validTo}
                </time>
              </p>
            </header>

            <nav aria-label={title} className="mt-4 min-w-0">
              <ul className="grid min-w-0 grid-cols-2 gap-2 sm:gap-3">
                <li className="min-w-0">
                  <button
                    type="button"
                    onClick={onSaveToPhone}
                    className={btnClass}
                  >
                    <FillImage
                      src={saveIconSrc}
                      alt=""
                      sizes="20px"
                      className={iconBoxClass}
                    />
                    {isSaved ? "Saved" : saveLabel}
                  </button>
                </li>
                <li className="min-w-0">
                  <button
                    type="button"
                    onClick={onShowQr}
                    className={btnClass}
                  >
                    <FillImage
                      src={qrIconSrc}
                      alt=""
                      sizes="20px"
                      className={iconBoxClass}
                    />
                    {isQrVisible ? "Hide QR" : showQrLabel}
                  </button>
                </li>
              </ul>
            </nav>

            <p className="mt-4 text-xs leading-relaxed text-muted">{hint}</p>
          </section>

          <section
            aria-labelledby="discounts-heading"
            className={`min-w-0 bg-surface p-4 shadow-card rounded-card sm:p-6 ${
              animated ? "dc-anim-ready-delay-2" : "opacity-0"
            }`}
          >
            <h3
              id="discounts-heading"
              className="text-base font-bold text-foreground"
            >
              {discountsTitle}
            </h3>
            <dl className="mt-4 space-y-3 sm:mt-5 sm:space-y-4">
              {discounts.map((item) => (
                <div
                  key={item.label}
                  className="flex min-w-0 items-baseline justify-between gap-3 text-sm"
                >
                  <dt className="min-w-0 truncate text-foreground">
                    {item.label}
                  </dt>
                  <dd className="shrink-0 font-semibold text-brand">
                    {item.value}
                  </dd>

                </div>
              ))}
            </dl>
          </section>

          <nav
            aria-label={partnersLabel}
            className={`min-w-0 ${animated ? "dc-anim-ready-delay-2" : "opacity-0"}`}
          >
            <a
              href={partnersHref}
              className="flex min-w-0 items-center justify-between gap-3 rounded-2xl bg-surface px-4 py-4 text-sm shadow-card transition-colors hover:bg-background sm:px-6"
            >
              <span className="min-w-0 truncate font-medium text-foreground">
                {partnersLabel}
              </span>
              <span className="shrink-0 font-semibold text-brand">
                {partnersCta}
              </span>
            </a>
          </nav>
        </>
      ) : null}
    </>
  );
}

export const CardPanel = memo(CardPanelBase);
