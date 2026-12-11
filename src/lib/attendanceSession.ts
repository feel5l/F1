import { parseAttendancePeriod } from './attendancePeriod';

export interface AttendanceSessionFields {
  period: number;
  subject: string;
  classId: string;
  teacherEmail: string;
}

/** Firestore session document fields (date is added separately via serverTimestamp). */
export function buildAttendanceSessionFields(
  subject: string,
  periodInput: string,
  classId: string,
  teacherEmail: string,
  periodFallback = 2
): AttendanceSessionFields {
  return {
    period: parseAttendancePeriod(periodInput, periodFallback),
    subject,
    classId,
    teacherEmail,
  };
}