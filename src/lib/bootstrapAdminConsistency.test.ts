import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';
import { BOOTSTRAP_ADMIN_EMAIL } from './roleAccess';

const rulesSrc = readFileSync(resolve(__dirname, '../../firestore.rules'), 'utf8');

describe('bootstrap admin email consistency (client + Firestore rules)', () => {
  it('uses the same bootstrap admin email in roleAccess and firestore.rules', () => {
    expect(BOOTSTRAP_ADMIN_EMAIL).toBe('alzaem3000@gmail.com');
    expect(rulesSrc).toContain(`'${BOOTSTRAP_ADMIN_EMAIL}'`);
  });

  it('AuthContext references BOOTSTRAP_ADMIN_EMAIL only via shouldBootstrapAdminRole', () => {
    const authSrc = readFileSync(resolve(__dirname, 'AuthContext.tsx'), 'utf8');
    expect(authSrc).toContain('shouldBootstrapAdminRole');
    expect(authSrc).not.toContain(BOOTSTRAP_ADMIN_EMAIL);
  });
});