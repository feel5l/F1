import { describe, it, expect } from 'vitest';
import { parseAttendancePeriod } from './attendancePeriod';

describe('parseAttendancePeriod', () => {
  it('parses numeric period strings from the Select control', () => {
    expect(parseAttendancePeriod('2')).toBe(2);
    expect(parseAttendancePeriod('8')).toBe(8);
  });

  it('uses fallback when period is empty or non-numeric', () => {
    expect(parseAttendancePeriod('', 2)).toBe(2);
    expect(parseAttendancePeriod('abc', 3)).toBe(3);
  });

  it('rejects zero or negative values', () => {
    expect(parseAttendancePeriod('0', 2)).toBe(2);
    expect(parseAttendancePeriod('-1', 2)).toBe(2);
  });

  it('uses parseInt prefix behavior and default fallback of 1', () => {
    expect(parseAttendancePeriod('3rd')).toBe(3);
    expect(parseAttendancePeriod('abc')).toBe(1);
  });
});