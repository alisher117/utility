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
  "flex items-center justify-center gap-2 rounded-xl border border-border bg-surface px-3 py-3 text-sm font-semibold text-brand transition-colors hover:bg-background";

const iconBoxClass =
  "size-4 min-h-3.5 max-h-5 min-w-3.5 max-w-5";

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
      className={animated ? "dc-anim-ready-delay-2" : "opacity-0"}
    >
      <ul className="grid grid-cols-2 gap-3">
        <li>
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
        <li>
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
            className={`bg-surface p-6 shadow-card rounded-card ${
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

            <nav aria-label={title} className="mt-4">
              <ul className="grid grid-cols-2 gap-3">
                <li>
                  <button
                    type="button"
                    onClick={onSaveToPhone}
                    className={`${btnClass} w-full`}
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
                <li>
                  <button
                    type="button"
                    onClick={onShowQr}
                    className={`${btnClass} w-full`}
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
            className={`bg-surface p-6 shadow-card rounded-card ${
              animated ? "dc-anim-ready-delay-2" : "opacity-0"
            }`}
          >
            <h3
              id="discounts-heading"
              className="text-base font-bold text-foreground"
            >
              {discountsTitle}
            </h3>
            <dl className="mt-5 space-y-4">
              {discounts.map((item) => (
                <div
                  key={item.label}
                  className="flex items-baseline justify-between gap-4 text-sm"
                >
                  <dt className="text-foreground">{item.label}</dt>
                  <dd className="m-0 shrink-0 font-semibold text-brand">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <nav
            aria-label={partnersLabel}
            className={animated ? "dc-anim-ready-delay-2" : "opacity-0"}
          >
            <a
              href={partnersHref}
              className="flex items-center justify-between gap-3 rounded-2xl bg-surface px-6 py-4 text-sm shadow-card transition-colors hover:bg-background"
            >
              <span className="font-medium text-foreground">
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
