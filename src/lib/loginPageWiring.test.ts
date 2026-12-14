import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const loginSrc = readFileSync(resolve(__dirname, '../pages/Login.tsx'), 'utf8');

describe('Login page auth wiring (Google + school email + password reset)', () => {
  it('normalizes identifiers before email/password sign-in', () => {
    expect(loginSrc).toContain('normalizeSchoolEmail');
    expect(loginSrc).toMatch(/signInWithEmailAndPassword\(auth,\s*loginIdentifier/);
  });

  it('does not regress to inline @ghiabi.com append (merged PR #2 → schoolEmail helper)', () => {
    expect(loginSrc).not.toMatch(/includes\('@'\)/);
    expect(loginSrc).not.toMatch(/@ghiabi\.com`/);
    expect(loginSrc).toMatch(/normalizeSchoolEmail\(email\)/);
    expect(loginSrc).toMatch(/normalizeSchoolEmail\(resetEmail\)/);
  });

  it('gates password reset and normalizes reset email', () => {
    expect(loginSrc).toContain('canRequestPasswordReset');
    expect(loginSrc).toMatch(/const fullEmail = normalizeSchoolEmail\(resetEmail\)/);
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

  it('supports username-only identifiers in the login form (merged PR #2)', () => {
    const emailField = loginSrc.match(/id="email"[\s\S]*?\/>/)![0];
    expect(emailField).toMatch(/type="text"/);
    expect(emailField).toContain('placeholder="zayd12345"');
    expect(loginSrc).toContain('اسم المستخدم أو البريد الإلكتروني');
    const resetField = loginSrc.match(/id="resetEmail"[\s\S]*?\/>/)![0];
    expect(resetField).toMatch(/type="text"/);
    expect(resetField).toContain('zayd12345');
  });

  it('keeps reset dialog controls as type=button (merged PR #2 — avoid login form submit)', () => {
    const resetBlock = loginSrc.slice(loginSrc.indexOf('<Dialog open={isResetOpen}'));
    expect(resetBlock).toMatch(/DialogTrigger[\s\S]*type="button"/);
    expect(resetBlock).toMatch(
      /<Button type="button" onClick=\{handleResetPassword\}/
    );
    expect(resetBlock).toMatch(
      /<Button type="button" variant="outline" onClick=\{\(\) => setIsResetOpen\(false\)\}/
    );
    expect(resetBlock).toContain('id="resetEmail"');
    expect(resetBlock).toMatch(/id="resetEmail"[\s\S]*type="text"/);
  });
});