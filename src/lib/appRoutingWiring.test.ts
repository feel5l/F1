import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const appSrc = readFileSync(resolve(__dirname, '../App.tsx'), 'utf8');

/** Mirrors e2e/smoke_test.py — unauthenticated visitors must land on /login. */
describe('App routing wiring (unauthenticated access)', () => {
  it('redirects protected routes to /login when there is no user', () => {
    expect(appSrc).toContain('<Navigate to="/login" />');
    expect(appSrc).toMatch(/user \?/);
    expect(appSrc).toContain('path="/login"');
  });

  it('sends authenticated users away from /login to the dashboard', () => {
    expect(appSrc).toMatch(/path="\/login"[\s\S]*Navigate to="\/"/);
  });

  it('waits for auth bootstrap before rendering routes', () => {
    expect(appSrc).toContain('const { user, loading } = useAuth()');
    expect(appSrc).toMatch(/if \(loading\) return null/);
  });
});