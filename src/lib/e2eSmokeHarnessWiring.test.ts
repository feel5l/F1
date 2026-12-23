import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const smokeSrc = readFileSync(resolve(__dirname, '../../e2e/smoke_test.py'), 'utf8');

/** Guards Playwright smoke harness contract (merged cbfa307 / PR #3) without running a browser in CI. */
describe('e2e smoke_test.py harness wiring (merged Playwright smoke)', () => {
  it('defaults BASE_URL to local dev and allows artefact directory override', () => {
    expect(smokeSrc).toMatch(/base_url = os\.environ\.get\("BASE_URL", "http:\/\/localhost:3000"\)/);
    expect(smokeSrc).toMatch(/out_dir = os\.environ\.get\("OUT_DIR"/);
    expect(smokeSrc).toContain('os.makedirs(out_dir, exist_ok=True)');
  });

  it('launches headless Chromium and captures login/reset screenshots for debugging', () => {
    expect(smokeSrc).toContain('sync_playwright');
    expect(smokeSrc).toMatch(/chromium\.launch\(headless=True\)/);
    expect(smokeSrc).toMatch(/login_\{run_id\}\.png/);
    expect(smokeSrc).toMatch(/reset_dialog_\{run_id\}\.png/);
  });

  it('fails fast when an assertion fails and maps browser errors to exit code 2', () => {
    expect(smokeSrc).toMatch(/def expect\(condition: bool, message: str\)/);
    expect(smokeSrc).toMatch(/raise AssertionError\(message\)/);
    expect(smokeSrc).toMatch(/return 0[\s\S]*if __name__ == "__main__":/);
    expect(smokeSrc).toMatch(/if page_errors or console_errors:[\s\S]*return 2/);
  });

  it('waits for login UI before screenshots (reduces flaky empty captures)', () => {
    expect(smokeSrc).toContain('page.get_by_text("غيابي - Ghiyabi").wait_for()');
    expect(smokeSrc).toContain('page.locator("#resetEmail").wait_for()');
  });

  it('exercises password-reset dialog cancel without submitting the login form', () => {
    expect(smokeSrc).toContain('page.get_by_role("button", name="نسيت كلمة المرور؟").click()');
    expect(smokeSrc).toContain('page.get_by_role("button", name="إلغاء").click()');
  });
});