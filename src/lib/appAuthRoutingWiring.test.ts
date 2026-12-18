import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const appSrc = readFileSync(resolve(__dirname, '../App.tsx'), 'utf8');
const smokeSrc = readFileSync(resolve(__dirname, '../../e2e/smoke_test.py'), 'utf8');

describe('App auth routing ↔ e2e smoke (unauthenticated redirects)', () => {
  it('sends unauthenticated users on nested routes to /login', () => {
    expect(appSrc).toMatch(/user \? \([\s\S]*<Layout>/);
    expect(appSrc).toMatch(/:\s*\(\s*<Navigate to="\/login" \/>/);
  });

  it('keeps authenticated users off /login', () => {
    expect(appSrc).toMatch(/path="\/login" element=\{!user \? <Login \/> : <Navigate to="\/" \/>\}/);
  });

  it('documents root redirect expectation used by Playwright smoke', () => {
    expect(smokeSrc).toContain('page.goto(f"{base_url}/"');
    expect(smokeSrc).toMatch(/expect\("\/login" in page\.url/);
    expect(appSrc).toContain('<Route path="/" element={<Dashboard />} />');
  });

  it('returns null while auth is loading (pairs with AuthProvider gate)', () => {
    expect(appSrc).toMatch(/const \{ user, loading \} = useAuth\(\)/);
    expect(appSrc).toMatch(/if \(loading\) return null/);
  });
});