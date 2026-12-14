import { describe, it, expect } from 'vitest';
import { parseAttendancePeriod } from './attendancePeriod';

describe('parseAttendancePeriod', () => {
  it('parses valid period strings', () => {
    expect(parseAttendancePeriod('3')).toBe(3);
    expect(parseAttendancePeriod('8')).toBe(8);
  });

  it('falls back when period is empty or invalid', () => {
    expect(parseAttendancePeriod('', 2)).toBe(2);
    expect(parseAttendancePeriod('abc', 2)).toBe(2);
    expect(parseAttendancePeriod('0', 2)).toBe(2);
  });

  it('clamps periods above Firestore isValidSession max (10)', () => {
    expect(parseAttendancePeriod('11')).toBe(10);
    expect(parseAttendancePeriod('99', 2)).toBe(10);
  });
});