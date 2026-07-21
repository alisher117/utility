"use client";

import { DiscountCard } from "@/app/components/discount-card";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-foreground">
        Discount Card
        </h1>
      </header>


      <DiscountCard
        front={{
          brandName: "FIRCaspian",
          logoSrc: "/discount-card/logo.svg",
          logoAlt: "FIRCaspian",
          headline: "STAFFING\nSOLUTIONS\nFOR BUSINESS",
        }}
        back={{
          brandName: "FIRCaspian",
          logoSrc: "/discount-card/logo.svg",
          logoAlt: "FIRCaspian",
          employeeLabel: "Employee Info",
          qrSrc: "/discount-card/icon-qr-code.svg",
          qrAlt: "Employee QR code",
          website: "fircaspian.com",
          phone: "+7 712 275 32 72",
          email: "info@fircaspian.com",
          disclaimer:
            "If you need to check the validity of this badge please scan QR-code",
        }}
        panel={{
          callLabel: "Call",
          messageLabel: "Message",
          callIconSrc: "/discount-card/icon-phone.svg",
          messageIconSrc: "/discount-card/icon-mail.svg",
          title: "Card actions",
          statusLabel: "Active",
          validTo: "12.2026",
          saveLabel: "Save to phone",
          showQrLabel: "Show QR",
          hint: "Show this card with your ID at partner locations",
          saveIconSrc: "/discount-card/icon-phone.svg",
          qrIconSrc: "/discount-card/icon-qr.svg",
          discountsTitle: "Your discounts",
          discounts: [
            { label: "Restaurants & cafes", value: "up to 15%" },
            { label: "Fitness & sport", value: "up to 20%" },
            { label: "Pharmacies & health", value: "up to 10%" },
          ],
          partnersLabel: "Where your card works",
          partnersCta: "All partners →",
          partnersHref: "#partners",
        }}
      />
    </main>
  );
}
