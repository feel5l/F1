/** Upper bound enforced by Firestore `isValidSession` (period <= 10). */
export const MAX_ATTENDANCE_PERIOD = 10;

/** Parses period selection for Firestore sessions; avoids NaN from malformed state. */
export function parseAttendancePeriod(period: string, fallback = 1): number {
  const parsed = parseInt(period, 10);
  if (!Number.isFinite(parsed) || parsed < 1) {
    return fallback;
  }
  return Math.min(parsed, MAX_ATTENDANCE_PERIOD);
}