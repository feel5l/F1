import type { AttendanceStatus } from '../types';

export type AttendanceDraft = { status: AttendanceStatus; note: string };

/** Default attendance sheet: every active student starts as present with no note. */
export function buildDefaultAttendanceMap(
  students: ReadonlyArray<{ id: string }>
): Record<string, AttendanceDraft> {
  const initial: Record<string, AttendanceDraft> = {};
  for (const student of students) {
    initial[student.id] = { status: 'حاضر', note: '' };
  }
  return initial;
}