import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const smokeSrc = readFileSync(resolve(__dirname, '../../e2e/smoke_test.py'), 'utf8');
const appSrc = readFileSync(resolve(__dirname, '../App.tsx'), 'utf8');
const loginSrc = readFileSync(resolve(__dirname, '../pages/Login.tsx'), 'utf8');

const SMOKE_PROTECTED_ROUTES = [
  '/attendance',
  '/students',
  '/classes',
  '/staff',
  '/logs',
  '/reports',
] as const;

function routesFromSmokeScript(source: string): string[] {
  const match = source.match(/for route in (\[[^\]]+\])/);
  expect(match).toBeTruthy();
  return [...match![1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
}

describe('e2e smoke_test.py wiring (Playwright contract)', () => {
  it('lists the same protected routes registered in App.tsx', () => {
    const smokeRoutes = routesFromSmokeScript(smokeSrc);
    expect(smokeRoutes).toEqual([...SMOKE_PROTECTED_ROUTES]);

    for (const route of SMOKE_PROTECTED_ROUTES) {
      const segment = route.replace(/^\//, '');
      expect(appSrc).toContain(`path="/${segment}"`);
    }
  });

  it('expects unauthenticated visitors to reach /login', () => {
    expect(smokeSrc).toContain('expect("/login" in page.url');
    expect(smokeSrc).toContain('page.goto(f"{base_url}/"');
  });

  it('uses Login UI selectors that exist in Login.tsx', () => {
    expect(smokeSrc).toContain('غيابي - Ghiyabi');
    expect(loginSrc).toContain('غيابي - Ghiyabi');

    expect(smokeSrc).toContain('#email');
    expect(smokeSrc).toContain('#password');
    expect(smokeSrc).toContain('#resetEmail');
    expect(loginSrc).toContain('id="email"');
    expect(loginSrc).toContain('id="password"');
    expect(loginSrc).toContain('id="resetEmail"');

    expect(smokeSrc).toContain('الدخول السريع عبر حساب جوجل');
    expect(smokeSrc).toContain('تسجيل الدخول');
    expect(smokeSrc).toContain('نسيت كلمة المرور؟');
    expect(loginSrc).toContain('الدخول السريع عبر حساب جوجل');
    expect(loginSrc).toContain('تسجيل الدخول');
    expect(loginSrc).toContain('نسيت كلمة المرور؟');
  });
});