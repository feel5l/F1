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

  it('clears staffMember when staff/roles fetch fails (no stale elevated permissions)', () => {
    expect(authSrc).toMatch(/catch \(error\) \{[\s\S]*setStaffMember\(null\)/);
  });
});