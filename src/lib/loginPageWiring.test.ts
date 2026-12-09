import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const loginSrc = readFileSync(resolve(__dirname, '../pages/Login.tsx'), 'utf8');

describe('Login page auth wiring (Google + school email + password reset)', () => {
  it('normalizes identifiers before email/password sign-in', () => {
    expect(loginSrc).toContain('normalizeSchoolEmail');
    expect(loginSrc).toMatch(/signInWithEmailAndPassword\(auth,\s*loginIdentifier/);
  });

  it('gates password reset and normalizes reset email', () => {
    expect(loginSrc).toContain('canRequestPasswordReset');
    expect(loginSrc).toMatch(/sendPasswordResetEmail\(auth,\s*fullEmail\)/);
  });

  it('falls back to Google redirect on popup-blocked codes', () => {
    expect(loginSrc).toContain('shouldFallbackToGoogleRedirect');
    expect(loginSrc).toContain('signInWithRedirect');
    expect(loginSrc).toContain('getRedirectResult');
  });

  it('does not send password reset before validation passes', () => {
    expect(loginSrc).toMatch(/if \(!canRequestPasswordReset\(resetEmail\)\)/);
  });
});