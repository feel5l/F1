import { describe, it, expect } from 'vitest';
import { SMOKE_PROTECTED_ROUTES } from './smokeProtectedRoutes';

describe('SMOKE_PROTECTED_ROUTES', () => {
  it('lists every nested App route except login and dashboard root', () => {
    expect(SMOKE_PROTECTED_ROUTES).toEqual([
      '/attendance',
      '/students',
      '/classes',
      '/staff',
      '/logs',
      '/reports',
    ]);
  });

  it('has unique absolute paths (smoke loop assumes no duplicates)', () => {
    const unique = new Set(SMOKE_PROTECTED_ROUTES);
    expect(unique.size).toBe(SMOKE_PROTECTED_ROUTES.length);
    for (const route of SMOKE_PROTECTED_ROUTES) {
      expect(route.startsWith('/')).toBe(true);
      expect(route).not.toBe('/login');
    }
  });
});