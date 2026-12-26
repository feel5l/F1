import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const authSrc = readFileSync(resolve(__dirname, 'AuthContext.tsx'), 'utf8');

describe('AuthContext wiring (bootstrap + staff/roles merge)', () => {
  it('seeds ADMIN in roles/{email} via shouldBootstrapAdminRole', () => {
    expect(authSrc).toContain('shouldBootstrapAdminRole');
    expect(authSrc).toMatch(/if \(shouldBootstrapAdminRole\(authUser\.email,\s*roleData\)\)/);
    expect(authSrc).toMatch(/setDoc\(roleRef,\s*\{\s*role:\s*'ADMIN'/);
  });

  it('overrides staff appRole from roles collection (master for Firestore rules)', () => {
    expect(authSrc).toMatch(/doc\(db,\s*'roles',\s*authUser\.email\)/);
    expect(authSrc).toMatch(/data\.appRole = roleData\.role as AppRole/);
  });

  it('exposes RBAC flags from deriveAuthRoleFlags(staffMember.appRole)', () => {
    expect(authSrc).toContain('deriveAuthRoleFlags');
    expect(authSrc).toMatch(/deriveAuthRoleFlags\(staffMember\?\.appRole\)/);
  });

  it('does not render children until onAuthStateChanged finishes', () => {
    expect(authSrc).toMatch(/\{!loading && children\}/);
    expect(authSrc).toMatch(/setLoading\(false\)/);
  });

  it('clears staffMember when signed out or fetch fails', () => {
    expect(authSrc).toMatch(/if \(authUser && authUser\.email\)/);
    expect(authSrc).toMatch(/catch \(error\)[\s\S]*setStaffMember\(null\)/);
    const elseBranch = authSrc.slice(authSrc.indexOf('} else {'), authSrc.indexOf('setLoading(false)'));
    expect(elseBranch).toMatch(/setStaffMember\(null\)/);
  });
});