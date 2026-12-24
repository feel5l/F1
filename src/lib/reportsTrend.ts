import { format } from 'date-fns';
import { ar } from 'date-fns/locale';
import type { AttendanceLog, AttendanceStatus } from '../types';

const KNOWN_STATUSES: AttendanceStatus[] = ['حاضر', 'غائب', 'متأخر', 'بعذر'];

export interface ReportsTrendDayBucket {
  date: string;
  dateObj: Date;
  حاضر: number;
  غائب: number;
  متأخر: number;
  بعذر: number;
}

/** Groups attendance logs by calendar day for charting; ignores unknown statuses. */
export function aggregateReportsTrendByDay(logs: AttendanceLog[]): ReportsTrendDayBucket[] {
  const daily: Record<string, ReportsTrendDayBucket> = {};

  for (const log of logs) {
    if (!KNOWN_STATUSES.includes(log.status)) {
      continue;
    }
    const d = log.timestamp.toDate();
    const key = format(d, 'yyyy-MM-dd');
    if (!daily[key]) {
      daily[key] = {
        date: format(d, 'MMM d', { locale: ar }),
        dateObj: d,
        حاضر: 0,
        غائب: 0,
        متأخر: 0,
        بعذر: 0,
      };
    }
    daily[key][log.status]++;
  }

  return Object.values(daily).sort((a, b) => a.dateObj.getTime() - b.dateObj.getTime());
}