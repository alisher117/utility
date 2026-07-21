"use client";

import "./animations.css";

import { BackCard } from "./BackCard";
import { CardPanel } from "./CardPanel";
import { FrontCard } from "./FrontCard";
import type {
  BackCardAttrs,
  CardPanelAttrs,
  FrontCardAttrs,
} from "./types";
import { useDiscountCardUi } from "./useDiscountCardUi";

type DiscountCardProps = {
  front: FrontCardAttrs;
  back: BackCardAttrs;
  panel: CardPanelAttrs;
};

export function DiscountCard({ front, back, panel }: DiscountCardProps) {
  const ui = useDiscountCardUi();

  const panelShared = {
    ...panel,
    phone: back.phone,
    email: back.email,
    animated: ui.isReady,
    isSaved: ui.isSaved,
    isQrVisible: ui.isQrVisible,
    onSaveToPhone: ui.saveToPhone,
    onShowQr: ui.toggleQr,
  } as const;

  return (
    <section
      aria-label="Employee discount card"
      className="mx-auto grid w-full max-w-[960px] gap-5 px-6 py-6 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-12"
    >
      <section
        aria-label="Card faces"
        className="flex flex-col gap-5"
      >
        <FrontCard {...front} animated={ui.isReady} />
        <div
          className={
            ui.isQrHighlighted
              ? "rounded-card ring-2 ring-brand ring-offset-2 ring-offset-background"
              : undefined
          }
        >
          <BackCard {...back} animated={ui.isReady} />
        </div>
        <CardPanel {...panelShared} variant="contact" />
      </section>

      <aside
        aria-label="Card details"
        className="flex flex-col gap-5"
      >
        <CardPanel {...panelShared} variant="aside" />
      </aside>
    </section>
  );
}
