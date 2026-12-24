/**
 * The WhatsApp chat with Scoutly (the bot's own number). Every call to action opens it.
 * NEXT_PUBLIC_WHATSAPP_NUMBER (digits only with the country code, read at build time) overrides the default,
 * the bot's public number that the owner gave on 2026-12-20.
 */
export const DEFAULT_WHATSAPP_NUMBER = '918904569559';

export const WHATSAPP_GREETING = 'Hi Scoutly';

/** Digits only, 8 to 15 of them (E.164 without the plus). Anything else counts as not set. */
export function whatsappNumber(raw: string | undefined): string | null {
  const digits = (raw ?? '').replace(/[\s+()-]/g, '');
  return /^\d{8,15}$/.test(digits) ? digits : null;
}

/** https://wa.me/<number>?text=Hi%20Scoutly, or null when the number is not set. */
export function whatsappLink(raw: string | undefined): string | null {
  const n = whatsappNumber(raw);
  return n ? `https://wa.me/${n}?text=${encodeURIComponent(WHATSAPP_GREETING)}` : null;
}

/** The number as people read it: +91 89045 69559 for an Indian mobile, +digits for any other. */
export function formatNumber(digits: string): string {
  return digits.replace(/^91(\d{5})(\d{5})$/, '91 $1 $2').replace(/^/, '+');
}

export const WHATSAPP_DISPLAY = formatNumber(
  whatsappNumber(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER) ?? DEFAULT_WHATSAPP_NUMBER,
);

export const WHATSAPP_HREF =
  whatsappLink(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER) ?? whatsappLink(DEFAULT_WHATSAPP_NUMBER);
