import type { AttendanceStatus } from '../types';

export interface AttendanceDraftEntry {
  status: AttendanceStatus;
  note: string;
}

export interface AttendanceLogWritePayload {
  studentId: string;
  sessionId: string;
  classId: string;
  teacherEmail: string;
  status: AttendanceStatus;
  note: string;
}

/** Builds Firestore attendanceLog documents for a submitted session. */
export function buildAttendanceLogPayloads(
  attendance: Record<string, AttendanceDraftEntry>,
  sessionId: string,
  classId: string,
  teacherEmail: string
): AttendanceLogWritePayload[] {
  return Object.entries(attendance).map(([studentId, entry]) => ({
    studentId,
    sessionId,
    classId,
    teacherEmail,
    status: entry.status,
    note: entry.note,
  }));
}