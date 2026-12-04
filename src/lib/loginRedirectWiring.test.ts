import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

/** PR #2 / Google redirect: avoid navigating on empty getRedirectResult. */
describe('Login.tsx Google redirect completion', () => {
  const login = readFileSync(resolve(__dirname, '../pages/Login.tsx'), 'utf8');

  it('only navigates after getRedirectResult when a user is present', () => {
    expect(login).toMatch(/getRedirectResult\(auth\)/);
    expect(login).toMatch(/if \(!result\?\.user\) return/);
    expect(login).toMatch(/navigate\('\/'\)/);
  });
});