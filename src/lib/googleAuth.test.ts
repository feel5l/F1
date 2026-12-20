import { describe, it, expect } from 'vitest';
import {
  GOOGLE_POPUP_FALLBACK_ERROR_CODES,
  shouldFallbackToGoogleRedirect,
} from './googleAuth';

describe('GOOGLE_POPUP_FALLBACK_ERROR_CODES', () => {
  it('lists only Firebase popup errors that should trigger redirect fallback (merged PR #3)', () => {
    expect(GOOGLE_POPUP_FALLBACK_ERROR_CODES).toEqual([
      'auth/popup-blocked',
      'auth/popup-closed-by-user',
    ]);
    for (const code of GOOGLE_POPUP_FALLBACK_ERROR_CODES) {
      expect(shouldFallbackToGoogleRedirect(code)).toBe(true);
    }
  });
});

describe('shouldFallbackToGoogleRedirect', () => {
  it('returns true for popup blocked or closed by user', () => {
    expect(shouldFallbackToGoogleRedirect('auth/popup-blocked')).toBe(true);
    expect(shouldFallbackToGoogleRedirect('auth/popup-closed-by-user')).toBe(true);
  });

  it('returns false for other errors or missing code', () => {
    expect(shouldFallbackToGoogleRedirect('auth/network-request-failed')).toBe(false);
    expect(shouldFallbackToGoogleRedirect(null)).toBe(false);
    expect(shouldFallbackToGoogleRedirect(undefined)).toBe(false);
    expect(shouldFallbackToGoogleRedirect('')).toBe(false);
  });
});