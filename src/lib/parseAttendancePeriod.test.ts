import { describe, it, expect } from 'vitest';
import {
  MAX_ATTENDANCE_PERIOD,
  MIN_ATTENDANCE_PERIOD,
  parseAttendancePeriod,
} from './parseAttendancePeriod';

describe('parseAttendancePeriod', () => {
  it('clamps to Firestore-valid range', () => {
    expect(parseAttendancePeriod('0')).toBe(MIN_ATTENDANCE_PERIOD);
    expect(parseAttendancePeriod('99')).toBe(MAX_ATTENDANCE_PERIOD);
    expect(parseAttendancePeriod('2')).toBe(2);
  });

  it('defaults invalid input to period 1', () => {
    expect(parseAttendancePeriod('')).toBe(1);
    expect(parseAttendancePeriod('abc')).toBe(1);
  });
});