import type { AttendanceStatus } from '../types';

export interface AttendanceStatusCounts {
  present: number;
  absent: number;
  late: number;
  excused: number;
}

export function countAttendanceStatuses(
  entries: ReadonlyArray<{ status: AttendanceStatus }>
): AttendanceStatusCounts {
  return {
    present: entries.filter((a) => a.status === 'حاضر').length,
    absent: entries.filter((a) => a.status === 'غائب').length,
    late: entries.filter((a) => a.status === 'متأخر').length,
    excused: entries.filter((a) => a.status === 'بعذر').length,
  };
}

export function computeAttendanceRate(present: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((present / total) * 100);
}

/** Matches Reports page: present + late + excused count toward the rate. */
export function computeReportsAttendanceRate(
  present: number,
  late: number,
  excused: number,
  total: number
): number {
  if (total <= 0) return 0;
  return Math.round(((present + late + excused) / total) * 100);
}

/** Matches Dashboard KPI: present + late over enrolled students for the day. */
export function computeDashboardAttendanceRate(
  present: number,
  late: number,
  totalStudents: number
): number {
  if (totalStudents <= 0) return 0;
  return Math.round(((present + late) / totalStudents) * 100);
}
