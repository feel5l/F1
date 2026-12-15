import { describe, it, expect } from 'vitest';
import { normalizeSchoolLoginIdentifier } from './loginIdentifier';

describe('normalizeSchoolLoginIdentifier', () => {
  it('appends school domain for username-only logins', () => {
    expect(normalizeSchoolLoginIdentifier('zayd12345')).toBe('zayd12345@ghiabi.com');
  });

  it('preserves full email addresses', () => {
    expect(normalizeSchoolLoginIdentifier('user@ghiabi.com')).toBe('user@ghiabi.com');
    expect(normalizeSchoolLoginIdentifier('user@other.com')).toBe('user@other.com');
  });

  it('trims whitespace', () => {
    expect(normalizeSchoolLoginIdentifier('  zayd12345  ')).toBe('zayd12345@ghiabi.com');
  });
});