import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

/** Playwright selectors and labels exercised in e2e/smoke_test.py (merged cbfa307). */
const SMOKE_LOGIN_FIELD_IDS = ['email', 'password', 'resetEmail'] as const;
const SMOKE_LOGIN_BUTTON_LABELS = [
  'الدخول السريع عبر حساب جوجل',
  'تسجيل الدخول',
  'نسيت كلمة المرور؟',
  'إلغاء',
] as const;

/** Reset submit must stay type="button" (merged PR #2) so nested login form is not submitted. */
const RESET_SUBMIT_LABEL = 'إرسال الرابط';

describe('e2e smoke selectors ↔ Login.tsx (Playwright smoke)', () => {
  const login = readFileSync(resolve(__dirname, '../pages/Login.tsx'), 'utf8');
  const smoke = readFileSync(resolve(__dirname, '../../e2e/smoke_test.py'), 'utf8');

  it('keeps Login field ids in sync with smoke_test.py locators', () => {
    for (const id of SMOKE_LOGIN_FIELD_IDS) {
      expect(login).toMatch(new RegExp(`id="${id}"`));
      expect(smoke).toMatch(new RegExp(`#${id}`));
    }
  });

  it('keeps Arabic button labels used by get_by_role in smoke_test.py', () => {
    for (const label of SMOKE_LOGIN_BUTTON_LABELS) {
      expect(login).toContain(label);
      expect(smoke).toContain(label);
    }
  });

  it('keeps login title assertion text on the card', () => {
    const title = 'غيابي - Ghiyabi';
    expect(login).toContain(title);
    expect(smoke).toContain(title);
  });

  it('keeps password-reset submit as a non-submit button with a stable Arabic label', () => {
    expect(login).toContain(RESET_SUBMIT_LABEL);
    expect(login).toMatch(
      new RegExp(
        `type="button"[^>]*onClick=\\{handleResetPassword\\}[\\s\\S]*${RESET_SUBMIT_LABEL}|${RESET_SUBMIT_LABEL}[\\s\\S]*type="button"[^>]*onClick=\\{handleResetPassword\\}`
      )
    );
  });
});