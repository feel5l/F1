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

  it('does not treat empty getRedirectResult as a successful login (merged f4d9c76)', () => {
    const redirectEffect = loginSrc.slice(
      loginSrc.indexOf('getRedirectResult(auth)'),
      loginSrc.indexOf('}, [navigate]);')
    );
    expect(redirectEffect).toMatch(/if \(!result\?\.user\) return;/);
    expect(redirectEffect).toMatch(/navigate\('\/'\)/);
  });

  it('clears Google loading state even when falling back to redirect', () => {
    const handler = loginSrc.slice(
      loginSrc.indexOf('const handleGoogleLogin'),
      loginSrc.indexOf('const handleLogin')
    );
    expect(handler).toMatch(/await signInWithRedirect\(auth, provider\)/);
    expect(handler).toMatch(/finally \{[\s\S]*setLoading\(false\)/);
    const redirectReturn = handler.indexOf('await signInWithRedirect');
    const finallyBlock = handler.indexOf('finally');
    expect(finallyBlock).toBeGreaterThan(redirectReturn);
  });

  it('does not send password reset before validation passes', () => {
    expect(loginSrc).toMatch(/if \(!canRequestPasswordReset\(resetEmail\)\)/);
  });

  it('does not set reset loading state when validation fails (merged PR #2)', () => {
    const handler = loginSrc.slice(
      loginSrc.indexOf('const handleResetPassword'),
      loginSrc.indexOf('return (', loginSrc.indexOf('const handleResetPassword'))
    );
    expect(handler).toMatch(/if \(!canRequestPasswordReset\(resetEmail\)\)[\s\S]*return;/);
    const validationReturn = handler.indexOf('return;');
    const loadingSet = handler.indexOf('setResetLoading(true)');
    expect(loadingSet).toBeGreaterThan(validationReturn);
  });

  it('keeps Google OAuth control outside email/password form (merged f4d9c76)', () => {
    const googleIdx = loginSrc.indexOf('onClick={handleGoogleLogin}');
    const formIdx = loginSrc.indexOf('<form onSubmit={handleLogin}');
    expect(googleIdx).toBeGreaterThan(-1);
    expect(formIdx).toBeGreaterThan(googleIdx);
    const between = loginSrc.slice(googleIdx, formIdx);
    expect(between).not.toContain('<form');
  });

  it('accepts username-only identifiers on the login field (merged PR #2)', () => {
    const emailField = loginSrc.match(/id="email"[\s\S]*?\/>\s*\n/)?.[0] ?? '';
    expect(emailField).toMatch(/type="text"/);
    expect(loginSrc).toContain('placeholder="zayd12345"');
    expect(loginSrc).toContain('اسم المستخدم أو البريد الإلكتروني');
    expect(loginSrc).not.toMatch(/id="email"[\s\S]*type="email"/);
  });

  it('closes the reset dialog after a successful password-reset email send', () => {
    const handler = loginSrc.slice(
      loginSrc.indexOf('const handleResetPassword'),
      loginSrc.indexOf('return (', loginSrc.indexOf('const handleResetPassword'))
    );
    expect(handler).toMatch(
      /toast\.success\('تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني'\)[\s\S]*setIsResetOpen\(false\)/
    );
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