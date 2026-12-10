import { describe, it, expect } from 'vitest';
import {
  buildDashboardAttendanceKpisFromLogs,
  buildReportsPageStats,
  computeAttendanceRate,
  computeDashboardAttendanceRate,
  computeReportsDisciplineRate,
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

  it('ignores unknown status values instead of miscounting', () => {
    const counts = countAttendanceStatuses([
      { status: 'حاضر' },
      { status: 'غائب' },
      // @ts-expect-error — corrupted or legacy row must not inflate KPI buckets
      { status: 'unknown' },
    ]);
    expect(counts).toEqual({ present: 1, absent: 1, late: 0, excused: 0 });
  });
});

describe('computeAttendanceRate', () => {
  it('returns rounded percentage and guards zero total', () => {
    expect(computeAttendanceRate(7, 10)).toBe(70);
    expect(computeAttendanceRate(0, 0)).toBe(0);
  });
});

describe('computeReportsDisciplineRate', () => {
  it('counts present, late, and excused toward discipline rate', () => {
    expect(computeReportsDisciplineRate(50, 10, 5, 100)).toBe(65);
    expect(computeReportsDisciplineRate(0, 0, 0, 0)).toBe(0);
  });

  it('excludes pure absent entries from the numerator', () => {
    expect(computeReportsDisciplineRate(80, 0, 0, 100)).toBe(80);
  });
});

describe('computeDashboardAttendanceRate', () => {
  it('uses enrolled students as denominator, not log count', () => {
    expect(computeDashboardAttendanceRate(45, 5, 50)).toBe(100);
    expect(computeDashboardAttendanceRate(40, 0, 50)).toBe(80);
    expect(computeDashboardAttendanceRate(0, 0, 0)).toBe(0);
  });

  it('does not count excused absences as attendance on dashboard', () => {
    expect(computeDashboardAttendanceRate(40, 5, 50)).toBe(90);
  });

  it('caps at 100% when duplicate log rows inflate present+late above enrollment', () => {
    expect(computeDashboardAttendanceRate(60, 10, 50)).toBe(100);
  });
});

describe('buildReportsPageStats', () => {
  it('aggregates status buckets and discipline rate in one pass', () => {
    expect(
      buildReportsPageStats([
        { status: 'حاضر' },
        { status: 'حاضر' },
        { status: 'غائب' },
        { status: 'متأخر' },
        { status: 'بعذر' },
      ])
    ).toEqual({
      total: 5,
      present: 2,
      absent: 1,
      late: 1,
      excused: 1,
      rate: 80,
    });
  });

  it('ignores corrupted status values when computing rate', () => {
    expect(
      buildReportsPageStats([
        { status: 'حاضر' },
        // @ts-expect-error legacy row
        { status: 'UNKNOWN' },
      ])
    ).toEqual({
      total: 2,
      present: 1,
      absent: 0,
      late: 0,
      excused: 0,
      rate: 50,
    });
  });
});

describe('buildDashboardAttendanceKpisFromLogs', () => {
  it('maps log counts to dashboard KPI fields using enrollment denominator', () => {
    expect(
      buildDashboardAttendanceKpisFromLogs(
        [{ status: 'حاضر' }, { status: 'متأخر' }, { status: 'غائب' }, { status: 'بعذر' }],
        10
      )
    ).toEqual({
      absentToday: 1,
      lateToday: 1,
      attendanceRate: 20,
    });
  });

  it('caps attendance rate when logs exceed enrolled students', () => {
    expect(
      buildDashboardAttendanceKpisFromLogs(
        Array.from({ length: 12 }, () => ({ status: 'حاضر' as const })),
        10
      )
    ).toEqual({
      absentToday: 0,
      lateToday: 0,
      attendanceRate: 100,
    });
  });
});