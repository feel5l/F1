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
});