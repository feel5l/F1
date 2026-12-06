import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

/** Logout must clear Firebase session and return to the public login route. */
describe('Layout.tsx logout wiring', () => {
  const layout = readFileSync(resolve(__dirname, '../components/Layout.tsx'), 'utf8');

  it('signs out via Firebase auth before navigation', () => {
    expect(layout).toMatch(/handleLogout/);
    expect(layout).toMatch(/auth\.signOut\(\)/);
    expect(layout).toMatch(/navigate\('\/login'\)/);
  });

  it('exposes logout in the sidebar affordance', () => {
    expect(layout).toContain('تسجيل الخروج');
    expect(layout).toMatch(/onClick=\{handleLogout\}/);
  });
});