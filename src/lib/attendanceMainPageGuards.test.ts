import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const attendanceSrc = readFileSync(resolve(__dirname, '../pages/Attendance.tsx'), 'utf8');

/**
 * Regression guards for Attendance on main (inline Firestore flow, not yet refactored to lib/*).
 * Complements unit tests on roleAccess and attendanceSubmit used after page extraction.
 */
describe('Attendance page guards (main — class scope + Firestore writes)', () => {
  it('limits class pickers for plain teachers to their homeroom teacherEmail', () => {
    expect(attendanceSrc).toMatch(/canSeeAll/);
    expect(attendanceSrc).toMatch(/ATTENDANCE_OFFICER/);
    expect(attendanceSrc).toMatch(/teacherEmail === user\?\.email/);
  });

  it('loads only active students for the selected class', () => {
    expect(attendanceSrc).toMatch(/where\('classId', '==', selectedClass\)/);
    expect(attendanceSrc).toMatch(/where\('isActive', '==', true\)/);
  });

  it('requires class, subject, and signed-in email before submit', () => {
    expect(attendanceSrc).toMatch(
      /if \(!selectedClass \|\| !subject \|\| !user\?\.email\)/
    );
  });

  it('writes matching teacherEmail on session and attendanceLogs (Firestore rules)', () => {
    const submitBlock = attendanceSrc.slice(
      attendanceSrc.indexOf('const submitAttendance'),
      attendanceSrc.indexOf('const attendanceList')
    );
    expect(submitBlock).toMatch(/teacherEmail:\s*user\.email/);
    expect(submitBlock.match(/teacherEmail:\s*user\.email/g)?.length).toBeGreaterThanOrEqual(2);
    expect(submitBlock).toMatch(/classId:\s*selectedClass/);
  });

  it('routes Firestore write failures through handleFirestoreError', () => {
    expect(attendanceSrc).toContain('handleFirestoreError');
    expect(attendanceSrc).toMatch(/catch \(error\)[\s\S]*OperationType\.WRITE/);
  });
});