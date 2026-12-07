import { describe, it, expect } from 'vitest';
import { buildAttendanceSessionFields } from './attendanceSession';

describe('buildAttendanceSessionFields', () => {
  it('parses period and preserves teacher/class attribution', () => {
    expect(
      buildAttendanceSessionFields('لغتي', '3', 'class-1', 'teacher@ghiabi.com')
    ).toEqual({
      period: 3,
      subject: 'لغتي',
      classId: 'class-1',
      teacherEmail: 'teacher@ghiabi.com',
    });
  });

  it('applies default period when the Select value is invalid', () => {
    expect(
      buildAttendanceSessionFields('رياضيات', '', 'c', 't@x.com', 2).period
    ).toBe(2);
  });
});