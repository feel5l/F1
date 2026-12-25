import { describe, it, expect } from 'vitest';
import { canSubmitAttendanceSession } from './attendanceSubmit';

describe('canSubmitAttendanceSession', () => {
  it('requires class, subject, teacher email, and a non-empty roster', () => {
    expect(canSubmitAttendanceSession('class-1', 'رياضيات', 'teacher@ghiabi.com', 24)).toBe(true);
  });

  it('rejects missing or blank fields', () => {
    expect(canSubmitAttendanceSession('', 'رياضيات', 'teacher@ghiabi.com', 1)).toBe(false);
    expect(canSubmitAttendanceSession('class-1', '   ', 'teacher@ghiabi.com', 1)).toBe(false);
    expect(canSubmitAttendanceSession('class-1', 'رياضيات', undefined, 1)).toBe(false);
    expect(canSubmitAttendanceSession('class-1', 'رياضيات', '  ', 1)).toBe(false);
    expect(canSubmitAttendanceSession('class-1', 'رياضيات', 'teacher@ghiabi.com', 0)).toBe(false);
  });
});