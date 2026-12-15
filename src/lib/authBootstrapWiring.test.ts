import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { BOOTSTRAP_ADMIN_EMAIL } from './roles';

/**
 * Regression guards for merged auth work (Google login + roles bootstrap).
 * Reads sources instead of mounting Firebase.
 */
describe('auth bootstrap wiring', () => {
  const authContextSource = readFileSync(
    path.resolve(__dirname, 'AuthContext.tsx'),
    'utf8'
  );
  const rulesSource = readFileSync(
    path.resolve(__dirname, '../../firestore.rules'),
    'utf8'
  );

  it('uses shared bootstrap helper in AuthContext', () => {
    expect(authContextSource).toContain('needsBootstrapAdminRole');
    expect(authContextSource).toContain('applyRoleFromCollection');
  });

  it('keeps bootstrap email aligned with Firestore rules', () => {
    expect(rulesSource).toContain(BOOTSTRAP_ADMIN_EMAIL);
    expect(authContextSource).not.toContain("'alzaem3000@gmail.com'");
  });
});