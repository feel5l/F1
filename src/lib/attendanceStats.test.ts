import { describe, it, expect } from 'vitest';
import {
  buildDefaultAttendance,
  computeDashboardAttendanceRate,
  computeReportsAttendanceRate,
  summarizeAttendance,
} from './attendanceStats';

describe('summarizeAttendance', () => {
  it('counts Arabic status labels', () => {
    const summary = summarizeAttendance([
      { status: 'حاضر', note: '' },
      { status: 'غائب', note: '' },
      { status: 'متأخر', note: '' },
      { status: 'بعذر', note: '' },
      { status: 'حاضر', note: '' },
    ]);
    expect(summary).toEqual({ present: 2, absent: 1, late: 1, excused: 1 });
  });
});

describe('buildDefaultAttendance', () => {
  it('defaults every student to present', () => {
    const map = buildDefaultAttendance(['s1', 's2']);
    expect(map.s1.status).toBe('حاضر');
    expect(map.s2.note).toBe('');
  });
});

describe('attendance rates', () => {
  it('computes dashboard rate from enrolled students', () => {
    expect(computeDashboardAttendanceRate(40, 30, 5)).toBe(88);
    expect(computeDashboardAttendanceRate(0, 1, 0)).toBe(0);
  });

  it('includes excused in reports rate', () => {
    expect(computeReportsAttendanceRate(10, 5, 2, 1)).toBe(80);
    expect(computeReportsAttendanceRate(0, 0, 0, 0)).toBe(0);
  });
});