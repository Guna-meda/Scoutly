/**
 * The WhatsApp chat with Scoutly (the bot's own number). Every call to action opens it.
 * The number is the owner's setting, never written here: NEXT_PUBLIC_WHATSAPP_NUMBER, digits only with the
 * country code (for example 919876543210), read at build time. Without a valid number the buttons go to the
 * #join section on the home page, which says the chat link is not set yet.
 */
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

export const WHATSAPP_HREF = whatsappLink(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER);
