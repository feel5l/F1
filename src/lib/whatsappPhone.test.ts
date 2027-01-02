import { describe, it, expect } from 'vitest';
import { buildWhatsAppUrl, digitsOnlyPhone, resolveGuardianPhoneDigits } from './whatsappPhone';

describe('digitsOnlyPhone', () => {
  it('strips formatting characters from Saudi-style numbers', () => {
    expect(digitsOnlyPhone('+966 50 123 4567')).toBe('966501234567');
    expect(digitsOnlyPhone('050-123-4567')).toBe('0501234567');
  });

  it('returns empty string when no digits remain', () => {
    expect(digitsOnlyPhone('---')).toBe('');
  });
});

describe('resolveGuardianPhoneDigits', () => {
  it('returns digits when phone is present', () => {
    expect(resolveGuardianPhoneDigits('050-111-2222')).toBe('0501112222');
  });

  it('returns null for missing or non-numeric input', () => {
    expect(resolveGuardianPhoneDigits(undefined)).toBeNull();
    expect(resolveGuardianPhoneDigits('')).toBeNull();
    expect(resolveGuardianPhoneDigits('---')).toBeNull();
  });
});

describe('buildWhatsAppUrl', () => {
  it('encodes Arabic message text for wa.me links', () => {
    const url = buildWhatsAppUrl('966501234567', 'السلام عليكم');
    expect(url.startsWith('https://wa.me/966501234567?text=')).toBe(true);
    expect(decodeURIComponent(url.split('text=')[1]!)).toBe('السلام عليكم');
  });
});