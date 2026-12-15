import type { AttendanceStatus } from '../types';

export type AttendanceEntry = { status: AttendanceStatus; note: string };

export function buildDefaultAttendance(
  studentIds: string[]
): Record<string, AttendanceEntry> {
  const initial: Record<string, AttendanceEntry> = {};
  for (const id of studentIds) {
    initial[id] = { status: 'حاضر', note: '' };
  }
  return initial;
}

export function summarizeAttendance(entries: AttendanceEntry[]) {
  return {
    present: entries.filter((a) => a.status === 'حاضر').length,
    absent: entries.filter((a) => a.status === 'غائب').length,
    late: entries.filter((a) => a.status === 'متأخر').length,
    excused: entries.filter((a) => a.status === 'بعذر').length,
  };
}

/** Dashboard KPI: present + late over enrolled students. */
export function computeDashboardAttendanceRate(
  totalStudents: number,
  presentCount: number,
  lateCount: number
): number {
  if (totalStudents <= 0) return 0;
  return Math.round(((presentCount + lateCount) / totalStudents) * 100);
}

/** Reports page: excused counts toward attendance rate. */
export function computeReportsAttendanceRate(
  total: number,
  present: number,
  late: number,
  excused: number
): number {
  if (total <= 0) return 0;
  return Math.round(((present + late + excused) / total) * 100);
}