/** Firestore `isValidSession` allows periods 1–10. */
export const MIN_ATTENDANCE_PERIOD = 1;
export const MAX_ATTENDANCE_PERIOD = 10;

export function parseAttendancePeriod(raw: string): number {
  const n = parseInt(raw, 10);
  if (Number.isNaN(n)) return MIN_ATTENDANCE_PERIOD;
  return Math.min(MAX_ATTENDANCE_PERIOD, Math.max(MIN_ATTENDANCE_PERIOD, n));
}