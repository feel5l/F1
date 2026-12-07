import type { AttendanceStatus } from '../types';

export interface ReportsTrendPoint {
  dateKey: string;
  حاضر: number;
  غائب: number;
  متأخر: number;
  بعذر: number;
}

const STATUS_KEYS: AttendanceStatus[] = ['حاضر', 'غائب', 'متأخر', 'بعذر'];

function emptyTrendPoint(dateKey: string): ReportsTrendPoint {
  return { dateKey, حاضر: 0, غائب: 0, متأخر: 0, بعذر: 0 };
}

/** Aggregates Reports line-chart buckets by calendar day (yyyy-MM-dd). */
export function aggregateReportsTrendByDay(
  logs: ReadonlyArray<{ timestamp: { toDate(): Date }; status: AttendanceStatus }>
): ReportsTrendPoint[] {
  const daily = new Map<string, ReportsTrendPoint>();

  for (const log of logs) {
    const d = log.timestamp.toDate();
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    let bucket = daily.get(key);
    if (!bucket) {
      bucket = emptyTrendPoint(key);
      daily.set(key, bucket);
    }
    if (STATUS_KEYS.includes(log.status)) {
      bucket[log.status] += 1;
    }
  }

  return [...daily.values()].sort((a, b) => a.dateKey.localeCompare(b.dateKey));
}