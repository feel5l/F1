import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const loginSource = readFileSync(
  path.join(path.dirname(fileURLToPath(import.meta.url)), 'Login.tsx'),
  'utf8'
);

describe('Login page wiring guards', () => {
  it('uses shared school email normalization for login and password reset', () => {
    expect(loginSource).toContain("from '../lib/schoolEmail'");
    expect(loginSource).toContain('normalizeSchoolEmail(email)');
    expect(loginSource).toContain('normalizeSchoolEmail(resetEmail)');
    expect(loginSource).not.toMatch(/@ghiabi\.com`/);
  });

  it('keeps Google popup fallback to redirect for blocked popups', () => {
    expect(loginSource).toContain("error?.code === 'auth/popup-blocked'");
    expect(loginSource).toContain('signInWithRedirect');
  });
});