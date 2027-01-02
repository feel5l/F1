import { describe, it, expect } from 'vitest';
import { isAttendanceSubmitReady, parseAttendancePeriod } from './attendanceSubmit';

describe('isAttendanceSubmitReady', () => {
  it('requires class, non-empty subject, and teacher email', () => {
    expect(
      isAttendanceSubmitReady({
        selectedClass: 'c1',
        subject: 'رياضيات',
        teacherEmail: 't@school.com',
      })
    ).toBe(true);
  });

  it('rejects whitespace-only subject', () => {
    expect(
      isAttendanceSubmitReady({
        selectedClass: 'c1',
        subject: '   ',
        teacherEmail: 't@school.com',
      })
    ).toBe(false);
  });

  it('rejects missing class or email', () => {
    expect(
      isAttendanceSubmitReady({
        selectedClass: '',
        subject: 'لغتي',
        teacherEmail: 't@school.com',
      })
    ).toBe(false);
    expect(
      isAttendanceSubmitReady({
        selectedClass: 'c1',
        subject: 'لغتي',
        teacherEmail: undefined,
      })
    ).toBe(false);
  });
});

describe('parseAttendancePeriod', () => {
  it('parses valid period numbers', () => {
    expect(parseAttendancePeriod('3')).toBe(3);
  });

  it('falls back when period is invalid', () => {
    expect(parseAttendancePeriod('')).toBe(1);
    expect(parseAttendancePeriod('abc')).toBe(1);
    expect(parseAttendancePeriod('0')).toBe(1);
  });
});