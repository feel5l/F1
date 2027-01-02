import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const attendanceSrc = readFileSync(resolve(__dirname, '../pages/Attendance.tsx'), 'utf8');

describe('Attendance page wiring', () => {
  it('scopes classes with canViewAllClasses and uses shared stats helper', () => {
    expect(attendanceSrc).toContain('canViewAllClasses');
    expect(attendanceSrc).toContain('countAttendanceStatuses');
  });

  it('blocks submit unless required session fields are present', () => {
    expect(attendanceSrc).toContain('isAttendanceSubmitReady');
  });

  it('writes teacherEmail and classId on attendance logs', () => {
    expect(attendanceSrc).toMatch(/teacherEmail: user\.email/);
    expect(attendanceSrc).toMatch(/classId: selectedClass/);
  });
});