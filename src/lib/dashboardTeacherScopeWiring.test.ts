import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

describe('Dashboard.tsx teacher scope', () => {
  const source = readFileSync(resolve(__dirname, '../pages/Dashboard.tsx'), 'utf8');

  it('uses canViewAllClasses for student totals (parity with Attendance/Reports)', () => {
    expect(source).toMatch(/canViewAllClasses\(isAdmin, staffMember\?\.appRole\)/);
    expect(source).toMatch(/if \(canViewAll\)/);
  });

  it('limits plain-teacher student counts to classes assigned by teacherEmail', () => {
    expect(source).toMatch(/where\('teacherEmail', '==', user\?\.email\)/);
    expect(source).toMatch(/chunkForFirestoreIn/);
    expect(source).toMatch(/where\('classId', 'in', chunk\)/);
  });

  it('scopes today logs via shouldScopeAttendanceLogsByTeacherEmail, not isAdmin alone', () => {
    expect(source).toMatch(/shouldScopeAttendanceLogsByTeacherEmail/);
    expect(source).toMatch(/if \(scopeLogsByTeacher && user\?\.email\)/);
    expect(source).toMatch(/where\('teacherEmail', '==', user\.email\)/);
  });
});