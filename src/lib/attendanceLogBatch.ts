import type { AttendanceStatus } from '../types';

export interface AttendanceLogCreatePayload {
  studentId: string;
  sessionId: string;
  classId: string;
  teacherEmail: string;
  status: AttendanceStatus;
  note: string;
}

/** Builds per-student attendance log documents aligned with Firestore `isValidLog`. */
export function buildAttendanceLogPayloads(
  attendance: Record<string, { status: AttendanceStatus; note: string }>,
  sessionId: string,
  classId: string,
  teacherEmail: string
): AttendanceLogCreatePayload[] {
  return Object.entries(attendance).map(([studentId, entry]) => ({
    studentId,
    sessionId,
    classId,
    teacherEmail,
    status: entry.status,
    note: entry.note ?? '',
  }));
}