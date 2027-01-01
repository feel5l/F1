import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const smokeSrc = readFileSync(resolve(__dirname, '../../e2e/smoke_test.py'), 'utf8');
const appSrc = readFileSync(resolve(__dirname, '../App.tsx'), 'utf8');
const loginSrc = readFileSync(resolve(__dirname, '../pages/Login.tsx'), 'utf8');

/** Protected routes exercised in e2e/smoke_test.py when unauthenticated. */
const PROTECTED_ROUTES = [
  '/attendance',
  '/students',
  '/classes',
  '/staff',
  '/logs',
  '/reports',
] as const;

describe('Playwright smoke_test.py wiring (PR #3 regression guard)', () => {
  it('redirect loop covers every protected route declared in App.tsx', () => {
    for (const route of PROTECTED_ROUTES) {
      expect(smokeSrc).toContain(`"${route}"`);
      expect(appSrc).toContain(`path="${route}"`);
    }
  });

  it('smoke login UI selectors match Login page copy and ids', () => {
    expect(smokeSrc).toContain('غيابي - Ghiyabi');
    expect(loginSrc).toContain('غيابي - Ghiyabi');

    expect(smokeSrc).toContain('#email');
    expect(loginSrc).toContain('id="email"');

    expect(smokeSrc).toContain('#resetEmail');
    expect(loginSrc).toContain('id="resetEmail"');

    expect(smokeSrc).toContain('الدخول السريع عبر حساب جوجل');
    expect(loginSrc).toContain('الدخول السريع عبر حساب جوجل');

    expect(smokeSrc).toContain('نسيت كلمة المرور؟');
    expect(loginSrc).toContain('نسيت كلمة المرور؟');
  });

  it('smoke test asserts unauthenticated root visits end on /login', () => {
    expect(smokeSrc).toContain('expect("/login" in page.url');
    expect(appSrc).toContain('<Navigate to="/login" />');
  });
});