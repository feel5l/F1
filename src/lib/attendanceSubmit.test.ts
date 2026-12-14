import { describe, it, expect } from 'vitest';
import { canSubmitAttendanceSession } from './attendanceSubmit';

describe('canSubmitAttendanceSession', () => {
  it('requires class, subject, teacher email, and at least one student', () => {
    expect(canSubmitAttendanceSession('class-1', 'رياضيات', 'teacher@ghiabi.com', 25)).toBe(
      true
    );
  });

  it('rejects missing or blank fields', () => {
    expect(canSubmitAttendanceSession('', 'رياضيات', 'teacher@ghiabi.com', 1)).toBe(false);
    expect(canSubmitAttendanceSession('class-1', '   ', 'teacher@ghiabi.com', 1)).toBe(false);
    expect(canSubmitAttendanceSession('class-1', 'رياضيات', undefined, 1)).toBe(false);
    expect(canSubmitAttendanceSession('class-1', 'رياضيات', '  ', 1)).toBe(false);
  });

  it('rejects empty rosters to avoid session documents without logs', () => {
    expect(canSubmitAttendanceSession('class-1', 'رياضيات', 'teacher@ghiabi.com', 0)).toBe(false);
  });
});