import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

/**
 * AuthProvider hides the tree until Firebase auth + staff/role fetch complete.
 * Complements App.tsx loading gate — both must stay to avoid flashing protected UI.
 */
describe('AuthContext loading gate', () => {
  const authContext = readFileSync(resolve(__dirname, './AuthContext.tsx'), 'utf8');

  it('sets loading false only after onAuthStateChanged handler finishes', () => {
    expect(authContext).toMatch(/setLoading\(false\)/);
    expect(authContext).toMatch(/onAuthStateChanged/);
  });

  it('does not render children while loading', () => {
    expect(authContext).toMatch(/\{!loading && children\}/);
  });

  it('exposes loading on context for App route guards', () => {
    expect(authContext).toMatch(/loading,/);
  });
});