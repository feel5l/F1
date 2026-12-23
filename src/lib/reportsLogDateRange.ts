import { startOfDay, startOfMonth, subDays } from 'date-fns';

export type ReportsDateRange = 'all' | 'today' | 'week' | 'month';

export interface AttendanceLogWithTimestamp {
  timestamp: { toDate(): Date };
}

/** Client-side date filter used by Reports KPI queries (relative ranges). */
export function filterAttendanceLogsByDateRange<T extends AttendanceLogWithTimestamp>(
  logs: T[],
  dateRange: ReportsDateRange,
  now: Date
): T[] {
  if (dateRange === 'all') return logs;

  let start: Date;
  if (dateRange === 'today') {
    start = startOfDay(now);
  } else if (dateRange === 'week') {
    start = subDays(now, 7);
  } else {
    start = startOfMonth(now);
  }

  return logs.filter((l) => l.timestamp.toDate() >= start);
}