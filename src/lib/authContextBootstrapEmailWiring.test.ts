import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';
import { BOOTSTRAP_ADMIN_EMAIL } from './roleAccess';

describe('AuthContext.tsx bootstrap wiring', () => {
  const authContext = readFileSync(resolve(__dirname, './AuthContext.tsx'), 'utf8');

  it('centralizes bootstrap in shouldBootstrapAdminRole instead of inline email checks', () => {
    expect(authContext).toMatch(/shouldBootstrapAdminRole/);
    expect(authContext).not.toMatch(
      new RegExp(`authUser\\.email === ['"]${BOOTSTRAP_ADMIN_EMAIL.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}['"]`)
    );
  });

  it('derives UI role flags via deriveAuthRoleFlags', () => {
    expect(authContext).toMatch(/deriveAuthRoleFlags/);
  });

  it('sanitizes role documents via buildRoleDataForAuthMerge', () => {
    expect(authContext).toMatch(/buildRoleDataForAuthMerge/);
  });
});