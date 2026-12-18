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

  it('merges Firestore staff and roles through authStaffMerge helpers', () => {
    expect(authSrc).toContain('buildRoleDataForAuthMerge');
    expect(authSrc).toContain('resolveStaffMemberAfterAuth');
    expect(authSrc).toMatch(/resolveStaffMemberAfterAuth\([\s\S]*roleDataForMerge/);
  });

  it('exposes RBAC flags from deriveAuthRoleFlags(staffMember.appRole)', () => {
    expect(authSrc).toContain('deriveAuthRoleFlags');
    expect(authSrc).toMatch(/deriveAuthRoleFlags\(staffMember\?\.appRole\)/);
  });

  it('does not render children until onAuthStateChanged finishes (avoids protected-route flash)', () => {
    expect(authSrc).toMatch(/\{!loading && children\}/);
    expect(authSrc).toMatch(/setLoading\(false\)/);
  });
});