export function digitsOnlyPhone(phone: string): string {
  return phone.replace(/[^0-9]/g, '');
}

/** Returns dialable digits for WhatsApp, or null when input is missing or not numeric. */
export function resolveGuardianPhoneDigits(guardianPhone: string | undefined): string | null {
  if (!guardianPhone) return null;
  const digits = digitsOnlyPhone(guardianPhone);
  return digits.length > 0 ? digits : null;
}

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`;
}