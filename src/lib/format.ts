export const DEMO_HOTLINE_DISPLAY = "(021) 555-0188 (Demo)";

export function formatIDR(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatShortIDR(amount: number): string {
  if (amount >= 1_000_000) {
    const jutaan = amount / 1_000_000;
    const formatted = Number.isInteger(jutaan)
      ? jutaan.toString()
      : jutaan.toFixed(1).replace(".", ",");
    return `Rp ${formatted} Jt`;
  }
  return formatIDR(amount);
}

export function formatDateID(isoDate: string): string {
  if (!isoDate) return "-";
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(parsed);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function generateBookingCode(): string {
  const now = new Date();
  const y = now.getFullYear().toString().slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `HTU-${y}${m}-${rand}`;
}

export function hasConfiguredWhatsApp(): boolean {
  const configured = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(
    /\D/g,
    "",
  );
  return configured.length >= 10;
}

export function buildWhatsAppLink(message: string): string {
  const configured = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(
    /\D/g,
    "",
  );
  if (!configured || configured.length < 10) {
    return "/#konsultasi";
  }
  return `https://wa.me/${configured}?text=${encodeURIComponent(message)}`;
}

export function buildCustomerWhatsAppLink(
  rawPhone: string,
  message: string,
): string | null {
  const digits = rawPhone.replace(/\D/g, "");
  // Never generate outbound links for synthetic 0800 demo numbers
  if (!digits || digits.startsWith("0800") || digits.startsWith("62800")) {
    return null;
  }
  const intl = digits.startsWith("0") ? `62${digits.slice(1)}` : digits;
  return `https://wa.me/${intl}?text=${encodeURIComponent(message)}`;
}
