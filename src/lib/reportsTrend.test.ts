import { Timestamp } from 'firebase/firestore';
import { describe, it, expect } from 'vitest';
import type { AttendanceLog } from '../types';
import { aggregateReportsTrendByDay } from './reportsTrend';

function logAt(iso: string, status: AttendanceLog['status']): AttendanceLog {
  return {
    id: `log-${iso}-${status}`,
    studentId: 's1',
    sessionId: 'sess',
    status,
    note: '',
    timestamp: Timestamp.fromDate(new Date(iso)),
  };
}

describe('aggregateReportsTrendByDay', () => {
  it('buckets by day and sorts chronologically', () => {
    const buckets = aggregateReportsTrendByDay([
      logAt('2026-05-02T10:00:00Z', 'غائب'),
      logAt('2026-05-01T08:00:00Z', 'حاضر'),
      logAt('2026-05-01T12:00:00Z', 'متأخر'),
    ]);

    expect(buckets).toHaveLength(2);
    expect(buckets[0].حاضر).toBe(1);
    expect(buckets[0].متأخر).toBe(1);
    expect(buckets[1].غائب).toBe(1);
    expect(buckets[0].dateObj.getTime()).toBeLessThan(buckets[1].dateObj.getTime());
  });

  it('ignores corrupted or unknown status values', () => {
    const bad = logAt('2026-05-03T08:00:00Z', 'حاضر');
    (bad as { status: string }).status = '???';

    const buckets = aggregateReportsTrendByDay([
      logAt('2026-05-03T08:00:00Z', 'حاضر'),
      bad,
    ]);

    expect(buckets).toHaveLength(1);
    expect(buckets[0].حاضر).toBe(1);
  });
});