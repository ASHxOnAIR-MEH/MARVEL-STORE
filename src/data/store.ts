export interface StoreConfig {
  name: string;
  tagline: string;
  city: string;
  state: string;
  branchLabel: string;
  addressLine: string;
  hours: string;
  instagramHandle: string;
  instagramUrl: string;
  /**
   * Leave blank ("") if WhatsApp is not yet connected.
   * When blank, inquiry CTAs automatically copy the formatted message
   * and open Instagram DM at https://www.instagram.com/_marvel_store__
   *
   * To enable direct WhatsApp links, enter digits with country code (e.g. "919876543210").
   */
  whatsappNumber: string;
  /** Optional display phone number (e.g. "+91 98765 43210"). Leave blank when unconfigured. */
  phoneDisplay: string;
  inspectionPoints: number;
}

export const STORE_CONFIG: StoreConfig = {
  name: "MARVEL store",
  tagline: "Kerala's Destination for Flagship & 32-Point Certified Smartphones",
  city: "Kochi",
  state: "Kerala",
  branchLabel: "Kochi Flagship Showroom",
  addressLine: "MG Road, Ernakulam, Kochi, Kerala 682016",
  hours: "Mon – Sun · 10:00 AM – 9:00 PM IST",
  instagramHandle: "@_marvel_store__",
  instagramUrl: "https://www.instagram.com/_marvel_store__",
  whatsappNumber: "",
  phoneDisplay: "",
  inspectionPoints: 32,
};

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function calculateMonthlyEmi(principal: number, months: number): number {
  if (principal <= 0 || months <= 0) return 0;
  return Math.round(principal / months);
}

export function getSanitizedWhatsAppDigits(): string {
  const digits = STORE_CONFIG.whatsappNumber.replace(/\D/g, "");
  if (digits.length < 10) return "";
  if (/^91X+$/i.test(STORE_CONFIG.whatsappNumber.trim())) return "";
  return digits;
}

export function hasConfiguredWhatsApp(): boolean {
  return getSanitizedWhatsAppDigits().length >= 10;
}

export function buildWhatsAppInquiryUrl(message: string): string | null {
  const digits = getSanitizedWhatsAppDigits();
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function getInstagramDmUrl(): string {
  return STORE_CONFIG.instagramUrl;
}

export interface InquiryItemPayload {
  name: string;
  brand: string;
  condition: string;
  storage: string;
  color: string;
  price: number;
  emiMonths?: number;
  tradeInCredit?: number;
  quantity?: number;
}

export function buildSingleDeviceInquiryMessage(item: InquiryItemPayload): string {
  const lines = [
    `Hello ${STORE_CONFIG.name} (${STORE_CONFIG.city}),`,
    `I'm interested in:`,
    `• Device: ${item.name} (${item.condition})`,
    `• Variant: ${item.storage} · ${item.color}`,
    `• Listed Price: ${formatINR(item.price)}`,
  ];

  if (item.tradeInCredit && item.tradeInCredit > 0) {
    lines.push(`• Estimated Trade-In Credit: -${formatINR(item.tradeInCredit)}`);
  }

  if (item.emiMonths) {
    const netAmount = Math.max(0, item.price - (item.tradeInCredit ?? 0));
    const monthly = calculateMonthlyEmi(netAmount, item.emiMonths);
    lines.push(
      `• Preferred Plan: ${item.emiMonths}-Month No Cost EMI (${formatINR(monthly)}/mo)`
    );
  }

  lines.push(`Please share stock availability and showroom pickup details.`);
  return lines.join("\n");
}

export function buildBagInquiryMessage(
  items: InquiryItemPayload[],
  tradeInCredit = 0,
  emiMonths = 6,
  customerNote = ""
): string {
  if (items.length === 0) {
    return `Hello ${STORE_CONFIG.name}, I'd like to inquire about current flagship & certified pre-owned smartphones in Kerala.`;
  }

  let subtotal = 0;
  const itemLines = items.map((item, idx) => {
    const qty = item.quantity ?? 1;
    const lineTotal = item.price * qty;
    subtotal += lineTotal;
    return `${idx + 1}. ${item.name} (${item.condition}) — ${item.storage}, ${item.color}${qty > 1 ? ` × ${qty}` : ""} (${formatINR(lineTotal)})`;
  });

  const netPayable = Math.max(0, subtotal - tradeInCredit);
  const monthly = calculateMonthlyEmi(netPayable, emiMonths);

  const lines = [
    `Hello ${STORE_CONFIG.name} (${STORE_CONFIG.city}),`,
    `Here is my Inquiry Bag summary:`,
    ...itemLines,
    ``,
    `• Bag Total: ${formatINR(subtotal)}`,
  ];

  if (tradeInCredit > 0) {
    lines.push(`• Est. Exchange / Trade-In Credit: -${formatINR(tradeInCredit)}`);
    lines.push(`• Est. Net Payable: ${formatINR(netPayable)}`);
  }

  lines.push(
    `• Preferred EMI Plan: ${emiMonths}-Month No Cost EMI (~${formatINR(monthly)}/mo)`
  );

  if (customerNote.trim()) {
    lines.push(`• Note: ${customerNote.trim()}`);
  }

  lines.push(`Please confirm availability at your Kerala showroom.`);
  return lines.join("\n");
}
