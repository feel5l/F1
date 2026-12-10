import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const attendanceSrc = readFileSync(resolve(__dirname, '../pages/Attendance.tsx'), 'utf8');

describe('Attendance page wiring (class scope + session submit pipeline)', () => {
  it('scopes visible classes with canViewAllClasses and filterClassesForUser', () => {
    expect(attendanceSrc).toContain('canViewAllClasses');
    expect(attendanceSrc).toContain('filterClassesForUser');
    expect(attendanceSrc).toMatch(
      /filterClassesForUser\(list,\s*canViewAll,\s*user\?\.email\)/
    );
  });

  it('initializes per-student attendance via buildDefaultAttendanceMap', () => {
    expect(attendanceSrc).toContain('buildDefaultAttendanceMap');
    expect(attendanceSrc).toMatch(
      /setAttendance\(buildDefaultAttendanceMap\(studentList\)\)/
    );
  });

  it('gates submit with canSubmitAttendanceSession and writes session fields helper', () => {
    expect(attendanceSrc).toContain('canSubmitAttendanceSession');
    expect(attendanceSrc).toContain('buildAttendanceSessionFields');
    expect(attendanceSrc).toMatch(
      /if \(!canSubmitAttendanceSession\(selectedClass,\s*subject,\s*user\?\.email\)\)/
    );
    expect(attendanceSrc).toMatch(
      /\.\.\.buildAttendanceSessionFields\(subject,\s*period,\s*selectedClass,\s*user\.email\)/
    );
  });

  it('derives headline counts from countAttendanceStatuses', () => {
    expect(attendanceSrc).toContain('countAttendanceStatuses');
    expect(attendanceSrc).toMatch(/countAttendanceStatuses\(attendanceList\)/);
  });

  it('routes write failures through handleFirestoreError', () => {
    expect(attendanceSrc).toMatch(
      /handleFirestoreError\(error,\s*OperationType\.WRITE,\s*'attendanceLogs'\)/
    );
  });
});