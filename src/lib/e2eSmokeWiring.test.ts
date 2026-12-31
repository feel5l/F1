import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const smokeSrc = readFileSync(resolve(__dirname, '../../e2e/smoke_test.py'), 'utf8');
const appSrc = readFileSync(resolve(__dirname, '../App.tsx'), 'utf8');

describe('e2e smoke test wiring (unauthenticated redirects)', () => {
  it('asserts protected routes redirect to /login when unauthenticated', () => {
    for (const route of ['/attendance', '/students', '/classes', '/staff', '/logs', '/reports']) {
      expect(smokeSrc).toContain(`"${route}"`);
      expect(smokeSrc).toMatch(/\/login.*in page\.url/);
    }
  });

  it('covers login UI elements merged with Google + password reset flows', () => {
    expect(smokeSrc).toContain('الدخول السريع عبر حساب جوجل');
    expect(smokeSrc).toContain('نسيت كلمة المرور؟');
    expect(smokeSrc).toContain('#resetEmail');
  });

  it('smoke protected paths match App route definitions', () => {
    for (const route of ['attendance', 'students', 'classes', 'staff', 'logs', 'reports']) {
      expect(appSrc).toMatch(new RegExp(`path=["']/?${route}`));
    }
  });
});