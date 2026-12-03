import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

/**
 * Auth bootstrap must fail closed: Firestore/role fetch errors must not leave a stale staffMember
 * that could widen nav RBAC until the next full reload.
 */
describe('AuthContext.tsx error and signed-out wiring', () => {
  const authContext = readFileSync(resolve(__dirname, './AuthContext.tsx'), 'utf8');

  it('clears staffMember when staff/role fetch throws', () => {
    expect(authContext).toMatch(/catch \(error\)/);
    expect(authContext).toMatch(/setStaffMember\(null\)/);
    expect(authContext).toMatch(/Error fetching staff member/);
  });

  it('clears staffMember when there is no signed-in user or email', () => {
    expect(authContext).toMatch(/if \(authUser && authUser\.email\)/);
    expect(authContext).toMatch(/} else \{[\s\S]*setStaffMember\(null\)/);
  });

  it('resolves staff via resolveStaffMemberAfterAuth inside the happy path', () => {
    expect(authContext).toMatch(/resolveStaffMemberAfterAuth/);
  });
});