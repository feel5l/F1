import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';
import { BOOTSTRAP_ADMIN_EMAIL } from './roleAccess';

/**
 * Bootstrap admin email must live in roleAccess + firestore.rules only —
 * not duplicated in AuthContext (drift caused rule/client bootstrap mismatches).
 */
describe('AuthContext bootstrap email wiring', () => {
  const authContext = readFileSync(resolve(__dirname, './AuthContext.tsx'), 'utf8');

  it('does not embed the bootstrap admin email literal', () => {
    expect(authContext).not.toContain(BOOTSTRAP_ADMIN_EMAIL);
  });

  it('gates bootstrap through shouldBootstrapAdminRole helper', () => {
    expect(authContext).toMatch(/shouldBootstrapAdminRole\(authUser\.email, roleData\)/);
  });
});