import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const rulesSrc = readFileSync(resolve(__dirname, '../../firestore.rules'), 'utf8');

const ATTENDANCE_STATUSES = ['حاضر', 'غائب', 'متأخر', 'بعذر'] as const;
const APP_ROLES = [
  'ADMIN',
  'TEACHER',
  'TEACHER_LEADER',
  'ATTENDANCE_OFFICER',
  'SUPERVISOR',
] as const;

describe('firestore.rules guards (data validation + RBAC)', () => {
  it('defaults to deny-all for unmatched paths', () => {
    expect(rulesSrc).toMatch(/match \/\{document=\*\*\} \{[\s\S]*allow read, write: if false/);
  });

  it('validates attendance status values against the app AttendanceStatus union', () => {
    for (const status of ATTENDANCE_STATUSES) {
      expect(rulesSrc).toContain(`'${status}'`);
    }
    expect(rulesSrc).toMatch(
      /data\.status in \['حاضر', 'غائب', 'متأخر', 'بعذر'\]/
    );
  });

  it('restricts document ids to safe Firestore paths', () => {
    expect(rulesSrc).toMatch(/function isValidId\(id\)/);
    expect(rulesSrc).toMatch(/id\.size\(\) <= 128/);
    expect(rulesSrc).toContain("id.matches('^[a-zA-Z0-9_\\\\-]+$')");
  });

  it('allows bootstrap admin to seed roles/{email} with ADMIN only', () => {
    expect(rulesSrc).toMatch(/function isBootstrapAdminEmail\(\)/);
    expect(rulesSrc).toMatch(/incoming\(\)\.keys\(\)\.hasOnly\(\['role'\]\)/);
    expect(rulesSrc).toMatch(/incoming\(\)\.role == 'ADMIN'/);
  });

  it('lists the same appRole enum used in TypeScript types', () => {
    for (const role of APP_ROLES) {
      expect(rulesSrc).toContain(`'${role}'`);
    }
  });
});