import { startOfDay, startOfMonth, subDays } from 'date-fns';

export type ReportDateRange = 'today' | 'week' | 'month' | 'all';

export interface TimestampLike {
  toDate(): Date;
}

export function filterLogsByDateRange<T extends { timestamp: TimestampLike }>(
  logs: readonly T[],
  dateRange: ReportDateRange,
  now: Date = new Date()
): T[] {
  if (dateRange === 'all') return [...logs];

  let start: Date;
  if (dateRange === 'today') {
    start = startOfDay(now);
  } else if (dateRange === 'week') {
    start = subDays(now, 7);
  } else {
    start = startOfMonth(now);
  }

  return logs.filter((log) => log.timestamp.toDate() >= start);
}