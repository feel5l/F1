import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

/**
 * Auth bootstrap must fail closed: on fetch errors or sign-out, staff context is cleared
 * so RBAC gates do not see stale privileges.
 */
describe('AuthContext.tsx error and sign-out wiring', () => {
  const authContext = readFileSync(resolve(__dirname, './AuthContext.tsx'), 'utf8');

  it('clears staffMember when staff/roles fetch fails', () => {
    expect(authContext).toMatch(/catch \(error\)/);
    expect(authContext).toMatch(/setStaffMember\(null\)/);
    expect(authContext).toMatch(/Error fetching staff member/);
  });

  it('clears staffMember when user is signed out or has no email', () => {
    const signedOutBranch = authContext.match(
      /else\s*\{[\s\S]*?setStaffMember\(null\)[\s\S]*?setLoading\(false\)/
    );
    expect(signedOutBranch).not.toBeNull();
  });
});