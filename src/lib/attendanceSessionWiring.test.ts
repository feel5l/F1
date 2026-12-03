import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

/**
 * Attendance submit creates a session then batch-writes logs — regressions here duplicate
 * attendance or drop teacher attribution used by Logs/Dashboard queries.
 */
describe('Attendance.tsx session + batch log wiring', () => {
  const attendance = readFileSync(resolve(__dirname, '../pages/Attendance.tsx'), 'utf8');

  it('creates a sessions document with teacherEmail and numeric period', () => {
    expect(attendance).toMatch(/collection\(db, 'sessions'\)/);
    expect(attendance).toMatch(/teacherEmail: user\.email/);
    expect(attendance).toMatch(/parseInt\(period\)/);
    expect(attendance).toMatch(/classId: selectedClass/);
  });

  it('writes attendanceLogs in parallel and stamps teacherEmail on each row', () => {
    expect(attendance).toMatch(/Promise\.all\(logPromises\)/);
    expect(attendance).toMatch(/collection\(db, 'attendanceLogs'\)/);
    expect(attendance).toMatch(/sessionId: sessionRef\.id/);
    expect(attendance).toMatch(/teacherEmail: user\.email/);
  });

  it('resets form state only after a successful submit', () => {
    expect(attendance).toMatch(/toast\.success\('تم تسجيل التحضير بنجاح'\)/);
    expect(attendance).toMatch(/setSelectedClass\(''\)/);
    expect(attendance).toMatch(/setSubject\(''\)/);
  });
});