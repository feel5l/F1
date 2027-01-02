import { describe, it, expect } from 'vitest';
import {
  GOOGLE_POPUP_FALLBACK_ERROR_CODES,
  shouldUseGoogleRedirectFallback,
} from './googleAuth';

describe('shouldUseGoogleRedirectFallback', () => {
  it('returns true only for recoverable popup failures', () => {
    for (const code of GOOGLE_POPUP_FALLBACK_ERROR_CODES) {
      expect(shouldUseGoogleRedirectFallback(code)).toBe(true);
    }
  });

  it('does not redirect for other auth errors or missing codes', () => {
    expect(shouldUseGoogleRedirectFallback('auth/network-request-failed')).toBe(false);
    expect(shouldUseGoogleRedirectFallback('auth/cancelled-popup-request')).toBe(false);
    expect(shouldUseGoogleRedirectFallback(undefined)).toBe(false);
    expect(shouldUseGoogleRedirectFallback(null)).toBe(false);
  });
});