import { describe, it, expect } from 'vitest';
import { canRequestPasswordReset, normalizeSchoolEmail, SCHOOL_EMAIL_DOMAIN } from './schoolEmail';

describe('normalizeSchoolEmail', () => {
  it('appends school domain for username-only identifiers', () => {
    expect(normalizeSchoolEmail('zayd12345')).toBe(`zayd12345@${SCHOOL_EMAIL_DOMAIN}`);
  });

  it('trims whitespace before normalization', () => {
    expect(normalizeSchoolEmail('  zayd12345  ')).toBe(`zayd12345@${SCHOOL_EMAIL_DOMAIN}`);
  });

  it('leaves full email addresses unchanged', () => {
    expect(normalizeSchoolEmail('teacher@example.com')).toBe('teacher@example.com');
  });

  it('leaves school-domain addresses unchanged (merged login flow)', () => {
    expect(normalizeSchoolEmail('zayd12345@ghiabi.com')).toBe('zayd12345@ghiabi.com');
    expect(normalizeSchoolEmail('  zayd12345@ghiabi.com ')).toBe('zayd12345@ghiabi.com');
  });

  it('does not double-append domain when identifier already contains @', () => {
    expect(normalizeSchoolEmail('user@ghiabi.com')).not.toContain('@ghiabi.com@');
  });

  it('returns empty string for blank input', () => {
    expect(normalizeSchoolEmail('   ')).toBe('');
  });

  it('does not append domain when @ is present even for minimal identifiers', () => {
    expect(normalizeSchoolEmail('@')).toBe('@');
    expect(canRequestPasswordReset('@')).toBe(true);
  });

  it('does not append domain when @ is already present (plus-address and subdomains)', () => {
    expect(normalizeSchoolEmail('user+tag@ghiabi.com')).toBe('user+tag@ghiabi.com');
    expect(normalizeSchoolEmail('teacher@other-school.edu')).toBe('teacher@other-school.edu');
  });
});

describe('canRequestPasswordReset', () => {
  it('requires a non-empty normalized identifier', () => {
    expect(canRequestPasswordReset('zayd12345')).toBe(true);
    expect(canRequestPasswordReset('   ')).toBe(false);
  });

  it('accepts trimmed username-only reset identifiers (merged PR #2)', () => {
    expect(canRequestPasswordReset('  zayd12345  ')).toBe(true);
    expect(canRequestPasswordReset('teacher@example.com')).toBe(true);
  });
});