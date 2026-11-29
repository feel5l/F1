import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

describe('Reports.tsx RBAC (class list refresh)', () => {
  const source = readFileSync(resolve(__dirname, '../pages/Reports.tsx'), 'utf8');

  it('scopes classes via canViewAllClasses and filterClassesForUser', () => {
    expect(source).toMatch(/canViewAllClasses\(isAdmin, staffMember\?\.appRole\)/);
    expect(source).toMatch(/filterClassesForUser/);
  });

  it('refetches classes when staff appRole changes (parity with Attendance)', () => {
    expect(source).toMatch(/\}, \[user, isAdmin, staffMember\?\.appRole\]\);/);
  });

  it('scopes attendance log fetch via shouldScopeAttendanceLogsByTeacherEmail', () => {
    expect(source).toMatch(/shouldScopeAttendanceLogsByTeacherEmail\(isAdmin, staffMember\?\.appRole\)/);
    expect(source).not.toMatch(/if \(!isAdmin && user\?\.email\)/);
  });
});