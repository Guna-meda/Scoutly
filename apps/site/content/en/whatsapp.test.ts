import { describe, expect, it } from 'vitest';
import { whatsappLink, whatsappNumber } from './whatsapp';

describe('WhatsApp chat link', () => {
  it('builds a wa.me link with the greeting from digits with the country code', () => {
    expect(whatsappLink('919876543210')).toBe('https://wa.me/919876543210?text=Hi%20Scoutly');
  });
  it('accepts a plus, spaces and dashes, and keeps digits only', () => {
    expect(whatsappNumber('+91 98765-43210')).toBe('919876543210');
  });
  it('treats an empty, short, long or non-numeric value as not set', () => {
    for (const bad of [undefined, '', '12345', '1234567890123456', 'call me', '91abc76543210'])
      expect(whatsappLink(bad), String(bad)).toBeNull();
  });
});
