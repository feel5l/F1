export interface AttendanceSubmitFields {
  selectedClass: string;
  subject: string;
  teacherEmail: string | null | undefined;
}

/** Mirrors Attendance page guard before creating a session and logs. */
export function isAttendanceSubmitReady(fields: AttendanceSubmitFields): boolean {
  const subject = fields.subject.trim();
  return Boolean(fields.selectedClass && subject && fields.teacherEmail);
}

/** Parses period select value; invalid input falls back to 1. */
export function parseAttendancePeriod(period: string): number {
  const n = parseInt(period, 10);
  return Number.isFinite(n) && n > 0 ? n : 1;
}