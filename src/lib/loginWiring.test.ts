import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import path from 'node:path';

describe('login page wiring', () => {
  const loginSource = readFileSync(
    path.resolve(__dirname, '../pages/Login.tsx'),
    'utf8'
  );

  it('normalizes identifiers through shared helper', () => {
    expect(loginSource).toContain('normalizeSchoolLoginIdentifier');
    expect(loginSource).not.toMatch(/@ghiabi\.com`/);
  });

  it('retains Google popup fallback to redirect', () => {
    expect(loginSource).toContain('auth/popup-blocked');
    expect(loginSource).toContain('signInWithRedirect');
  });
});