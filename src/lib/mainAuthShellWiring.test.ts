import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

/**
 * Merged feat(auth): BrowserRouter must wrap AuthProvider so useAuth works on all routes.
 * Mis-ordering causes blank screens or routes without session context.
 */
describe('main.tsx auth shell (session + routing)', () => {
  const main = readFileSync(resolve(__dirname, '../main.tsx'), 'utf8');

  it('wraps App with AuthProvider inside BrowserRouter', () => {
    const routerBeforeProvider =
      main.search(/BrowserRouter[\s\S]*AuthProvider[\s\S]*<App/) !== -1;
    expect(routerBeforeProvider).toBe(true);
  });

  it('mounts the RTL toast host alongside App', () => {
    expect(main).toMatch(/Toaster[^>]*dir="rtl"/);
    expect(main).toMatch(/position="top-center"/);
  });
});