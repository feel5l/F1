import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';
import { BOOTSTRAP_ADMIN_EMAIL } from './roleAccess';

const rulesSrc = readFileSync(resolve(__dirname, '../../firestore.rules'), 'utf8');
const authSrc = readFileSync(resolve(__dirname, 'AuthContext.tsx'), 'utf8');

describe('Firestore rules ↔ client bootstrap (merged Google auth + roles)', () => {
  it('reads roles safely when the roles/{email} document is missing', () => {
    expect(rulesSrc).toMatch(
      /function getAppRole\(\)[\s\S]*exists\(\/databases\/\$\(database\)\/documents\/roles\/\$\(request\.auth\.token\.email\)\)/
    );
    expect(rulesSrc).toMatch(/:\s*null;/);
  });

  it('does not grant admin via hardcoded emails (ADMIN only from roles doc)', () => {
    expect(rulesSrc).toMatch(/function isAdmin\(\)[\s\S]*getAppRole\(\) == 'ADMIN'/);
    expect(rulesSrc).not.toMatch(/alzaem2002@gmail\.com/);
    expect(rulesSrc).not.toMatch(/zayd12345@ghiabi\.com/);
  });

  it('keeps bootstrap admin email aligned with shouldBootstrapAdminRole', () => {
    expect(rulesSrc).toContain(`request.auth.token.email == '${BOOTSTRAP_ADMIN_EMAIL}'`);
    expect(BOOTSTRAP_ADMIN_EMAIL).toBe('alzaem3000@gmail.com');
  });

  it('allows first-time ADMIN seed only for bootstrap email with a minimal roles payload', () => {
    const rolesBlock = rulesSrc.slice(rulesSrc.indexOf('match /roles/{roleEmail}'));
    expect(rolesBlock).toContain('isBootstrapAdminEmail()');
    expect(rolesBlock).toContain('incoming().keys().hasOnly([\'role\'])');
    expect(rolesBlock).toContain("incoming().role == 'ADMIN'");
  });

  it('AuthContext bootstrap write matches rules create payload (role field only)', () => {
    expect(authSrc).toContain('shouldBootstrapAdminRole');
    expect(authSrc).toMatch(/setDoc\(roleRef,\s*\{\s*role:\s*'ADMIN'/);
    expect(authSrc).not.toMatch(/setDoc\(roleRef,\s*\{[\s\S]*updatedAt/);
  });
});