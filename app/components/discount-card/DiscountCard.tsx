"use client";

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
      className="mx-auto grid w-full min-w-0 max-w-dc gap-4 px-4 py-4 pt-6 sm:gap-5 sm:px-6 sm:py-6 lg:grid-cols-2 lg:gap-12"
    >
      <section
        aria-label="Card faces"
        className="flex min-w-0 flex-col gap-4 sm:gap-5"
      >
        <div className="relative min-w-0 pt-3">
          <FrontCard {...front} animated={ui.isReady} />
        </div>
        <div
          className={`min-w-0 ${
            ui.isQrHighlighted
              ? "rounded-card ring-2 ring-brand ring-offset-2 ring-offset-background"
              : ""
          }`}
        >
          <BackCard {...back} animated={ui.isReady} />
        </div>
        <CardPanel {...panelShared} variant="contact" />
      </section>

      <aside
        aria-label="Card details"
        className="flex min-w-0 flex-col gap-4 sm:gap-5"
      >
        <CardPanel {...panelShared} variant="aside" />
      </aside>
    </section>
  );
}