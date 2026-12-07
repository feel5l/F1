import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

/**
 * Attendance submission creates a session document then batch attendance logs;
 * regressions here lose teacher attribution or period/subject data.
 */
describe('Attendance.tsx session + batch log wiring', () => {
  const attendance = readFileSync(resolve(__dirname, '../pages/Attendance.tsx'), 'utf8');

  it('writes sessions with teacherEmail, classId, subject, and numeric period', () => {
    expect(attendance).toMatch(/collection\(db, 'sessions'\)/);
    expect(attendance).toMatch(/teacherEmail:\s*user\.email/);
    expect(attendance).toMatch(/classId:\s*selectedClass/);
    expect(attendance).toMatch(/subject,/);
    expect(attendance).toMatch(/period:\s*parseAttendancePeriod\(period/);
  });

  it('creates attendanceLogs in parallel with session id and teacher email', () => {
    expect(attendance).toMatch(/buildAttendanceLogPayloads/);
    expect(attendance).toMatch(/collection\(db, 'attendanceLogs'\)/);
    expect(attendance).toMatch(/sessionRef\.id/);
    expect(attendance).toMatch(/Promise\.all\(logPromises\)/);
    expect(attendance).toMatch(/user\.email/);
  });
});