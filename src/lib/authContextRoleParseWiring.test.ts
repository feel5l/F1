import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

/**
 * roles/{email} must be validated before merge; forged or mistyped role strings must not grant RBAC.
 */
describe('AuthContext.tsx role parse wiring', () => {
  const authContext = readFileSync(resolve(__dirname, './AuthContext.tsx'), 'utf8');

  it('sanitizes Firestore role via buildRoleDataForAuthMerge before resolveStaffMemberAfterAuth', () => {
    expect(authContext).toMatch(/buildRoleDataForAuthMerge\(roleData\)/);
    expect(authContext).toMatch(
      /resolveStaffMemberAfterAuth\([\s\S]*?roleDataForMerge/
    );
  });

  it('loads staff by authenticated email (not uid alone)', () => {
    expect(authContext).toMatch(/where\('email', '==', authUser\.email\)/);
    expect(authContext).toMatch(/if \(authUser && authUser\.email\)/);
  });

  it('reads roles document keyed by email for rules parity', () => {
    expect(authContext).toMatch(/doc\(db, 'roles', authUser\.email\)/);
  });
});