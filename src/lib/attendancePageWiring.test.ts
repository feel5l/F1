import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const attendanceSrc = readFileSync(resolve(__dirname, '../pages/Attendance.tsx'), 'utf8');

describe('Attendance page wiring (class scope + submit pipeline + Firestore errors)', () => {
  it('scopes class list via canViewAllClasses and filterClassesForUser', () => {
    expect(attendanceSrc).toContain('canViewAllClasses');
    expect(attendanceSrc).toContain('filterClassesForUser');
    expect(attendanceSrc).toMatch(/filterClassesForUser\(list,\s*canViewAll,\s*user\?\.email\)/);
  });

  it('loads only active students for the selected class', () => {
    expect(attendanceSrc).toMatch(/where\('classId',\s*'==',\s*selectedClass\)/);
    expect(attendanceSrc).toMatch(/where\('isActive',\s*'==',\s*true\)/);
    expect(attendanceSrc).toContain('buildDefaultAttendanceMap');
  });

  it('gates submit and builds session/logs through shared helpers', () => {
    expect(attendanceSrc).toContain('canSubmitAttendanceSession');
    expect(attendanceSrc).toMatch(
      /if \(!canSubmitAttendanceSession\(selectedClass,\s*subject,\s*user\?\.email,\s*students\.length\)\)/
    );
    expect(attendanceSrc).toContain('buildAttendanceLogPayloads');
    expect(attendanceSrc).toContain('buildAttendanceSessionFields');
    expect(attendanceSrc).toMatch(/\.\.\.buildAttendanceSessionFields\(subject,\s*period,\s*selectedClass,\s*user\.email\)/);
    expect(attendanceSrc).toContain('countAttendanceStatuses');
  });

  it('routes attendance write failures through handleFirestoreError', () => {
    expect(attendanceSrc).toMatch(
      /handleFirestoreError\(error,\s*OperationType\.WRITE,\s*'attendanceLogs'\)/
    );
  });
});