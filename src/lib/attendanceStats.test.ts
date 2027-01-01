import { describe, it, expect } from 'vitest';
import {
  computeAttendanceRate,
  computeDashboardAttendanceRate,
  computeReportsAttendanceRate,
  countAttendanceStatuses,
} from './attendanceStats';

describe('countAttendanceStatuses', () => {
  it('aggregates Arabic attendance statuses', () => {
    const counts = countAttendanceStatuses([
      { status: 'حاضر' },
      { status: 'حاضر' },
      { status: 'غائب' },
      { status: 'متأخر' },
      { status: 'بعذر' },
    ]);
    expect(counts).toEqual({ present: 2, absent: 1, late: 1, excused: 1 });
  });
});

describe('computeAttendanceRate', () => {
  it('returns rounded percentage and guards zero total', () => {
    expect(computeAttendanceRate(7, 10)).toBe(70);
    expect(computeAttendanceRate(0, 0)).toBe(0);
  });
});

describe('computeReportsAttendanceRate', () => {
  it('counts present, late, and excused toward the rate', () => {
    expect(computeReportsAttendanceRate(5, 2, 1, 10)).toBe(80);
    expect(computeReportsAttendanceRate(0, 0, 0, 0)).toBe(0);
  });
});

describe('computeDashboardAttendanceRate', () => {
  it('uses present and late over total enrolled students', () => {
    expect(computeDashboardAttendanceRate(18, 2, 25)).toBe(80);
    expect(computeDashboardAttendanceRate(0, 0, 0)).toBe(0);
  });
});
