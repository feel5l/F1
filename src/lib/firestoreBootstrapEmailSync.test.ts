import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';
import { BOOTSTRAP_ADMIN_EMAIL } from './roleAccess';

const rulesSrc = readFileSync(resolve(__dirname, '../../firestore.rules'), 'utf8');

describe('bootstrap admin email contract (app + Firestore rules)', () => {
  it('uses the same bootstrap email in roleAccess and firestore.rules', () => {
    expect(rulesSrc).toContain(BOOTSTRAP_ADMIN_EMAIL);
    expect(rulesSrc).toMatch(
      new RegExp(`request\\.auth\\.token\\.email == '${BOOTSTRAP_ADMIN_EMAIL.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}'`)
    );
  });
});