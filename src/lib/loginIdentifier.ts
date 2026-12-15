const SCHOOL_EMAIL_DOMAIN = '@ghiabi.com';

/** Username-only logins are expanded to the school domain (see Login page). */
export function normalizeSchoolLoginIdentifier(input: string): string {
  const trimmed = input.trim();
  return trimmed.includes('@') ? trimmed : `${trimmed}${SCHOOL_EMAIL_DOMAIN}`;
}