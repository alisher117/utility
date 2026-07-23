export type FrontCardAttrs = {
  brandName: string;
  logoSrc: string;
  logoAlt: string;
  headline: string;
  successIconSrc: string;
};

export type BackCardAttrs = {
  brandName: string;
  logoSrc: string;
  logoAlt: string;
  employeeLabel: string;
  qrSrc: string;
  qrAlt: string;
  website: string;
  phone: string;
  email: string;
  disclaimer: string;
};

export type DiscountItem = {
  label: string;
  value: string;
};

export type CardPanelAttrs = {
  callLabel: string;
  messageLabel: string;
  callIconSrc: string;
  messageIconSrc: string;
  title: string;
  statusLabel: string;
  validTo: string;
  saveLabel: string;
  showQrLabel: string;
  hint: string;
  saveIconSrc: string;
  qrIconSrc: string;
  discountsTitle: string;
  discounts: DiscountItem[];
  partnersLabel: string;
  partnersCta: string;
  partnersHref: string;
};
