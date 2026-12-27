import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const loginSrc = readFileSync(resolve(__dirname, '../pages/Login.tsx'), 'utf8');

describe('Login page wiring (Google + school email normalization)', () => {
  it('normalizes username-only logins through normalizeSchoolEmail', () => {
    expect(loginSrc).toContain("from '../lib/schoolEmail'");
    expect(loginSrc).toContain('normalizeSchoolEmail(email)');
    expect(loginSrc).toContain('normalizeSchoolEmail(resetEmail)');
  });

  it('supports Google popup with redirect fallback when popup is blocked', () => {
    expect(loginSrc).toContain('signInWithPopup');
    expect(loginSrc).toContain('auth/popup-blocked');
    expect(loginSrc).toContain('signInWithRedirect');
    expect(loginSrc).toContain('getRedirectResult');
  });

  it('requires credentials before email/password submit', () => {
    expect(loginSrc).toMatch(/type="password"[\s\S]*required/);
    expect(loginSrc).toMatch(/id="email"[\s\S]*required/);
  });

  it('wires password reset dialog fields used by e2e smoke_test.py', () => {
    expect(loginSrc).toContain('DialogTrigger render=');
    expect(loginSrc).toContain('id="resetEmail"');
    expect(loginSrc).toMatch(/if \(!fullEmail\)/);
    expect(loginSrc).toContain('sendPasswordResetEmail');
    expect(loginSrc).toContain('إلغاء');
    expect(loginSrc).toContain('إرسال الرابط');
  });
});