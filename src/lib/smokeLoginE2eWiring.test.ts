import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const loginSrc = readFileSync(resolve(__dirname, '../pages/Login.tsx'), 'utf8');
const smokeSrc = readFileSync(resolve(__dirname, '../../e2e/smoke_test.py'), 'utf8');

describe('Login page ↔ e2e smoke_test.py selectors (merged cbfa307)', () => {
  const smokeExpectations: Array<{ smoke: string; login: RegExp | string }> = [
    { smoke: 'غيابي - Ghiyabi', login: 'غيابي - Ghiyabi' },
    { smoke: '#email', login: /id="email"/ },
    { smoke: '#password', login: /id="password"/ },
    { smoke: 'الدخول السريع عبر حساب جوجل', login: 'الدخول السريع عبر حساب جوجل' },
    { smoke: 'تسجيل الدخول', login: /تسجيل الدخول/ },
    { smoke: 'نسيت كلمة المرور؟', login: 'نسيت كلمة المرور؟' },
    { smoke: '#resetEmail', login: /id="resetEmail"/ },
    { smoke: 'إلغاء', login: /إلغاء/ },
  ];

  it('keeps DOM hooks and copy that Playwright smoke relies on', () => {
    for (const { smoke, login } of smokeExpectations) {
      expect(smokeSrc).toContain(smoke);
      if (login instanceof RegExp) {
        expect(loginSrc).toMatch(login);
      } else {
        expect(loginSrc).toContain(login);
      }
    }
  });

  it('documents reset dialog controls as buttons so smoke cancel does not submit login form', () => {
    const resetBlock = loginSrc.slice(loginSrc.indexOf('<Dialog open={isResetOpen}'));
    expect(resetBlock).toMatch(/type="button"/);
    expect(smokeSrc).toContain('reset_dialog_');
  });

  it('fails the smoke run when browser console or page errors are detected (merged PR #3)', () => {
    expect(smokeSrc).toMatch(/console_errors/);
    expect(smokeSrc).toMatch(/page_errors/);
    expect(smokeSrc).toMatch(/if page_errors or console_errors:[\s\S]*return 2/);
  });
});