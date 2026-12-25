import { describe, it, expect } from 'vitest';
import { buildAttendanceSessionFields } from './attendanceSession';

describe('buildAttendanceSessionFields', () => {
  it('builds session fields with parsed period', () => {
    expect(
      buildAttendanceSessionFields('رياضيات', '4', 'class-1', 'teacher@school.com')
    ).toEqual({
      period: 4,
      subject: 'رياضيات',
      classId: 'class-1',
      teacherEmail: 'teacher@school.com',
    });
  });

  it('uses default period fallback when selection is invalid', () => {
    expect(buildAttendanceSessionFields('لغتي', '', 'c', 't@x.com', 2).period).toBe(2);
  });

  it('passes teacherEmail through unchanged for session/log Firestore create parity', () => {
    const teacherEmail = 'teacher@ghiabi.com';
    const atPeriodMax = buildAttendanceSessionFields('علوم', '10', 'class-9', teacherEmail);
    expect(atPeriodMax.teacherEmail).toBe(teacherEmail);
    expect(atPeriodMax.period).toBe(10);
  });

  it('clamps oversized period before Firestore isValidSession rejects the write', () => {
    expect(buildAttendanceSessionFields('تربية', '15', 'class-1', 't@x.com').period).toBe(10);
  });
});