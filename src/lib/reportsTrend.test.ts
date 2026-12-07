import { describe, it, expect } from 'vitest';
import { aggregateReportsTrendByDay } from './reportsTrend';

describe('aggregateReportsTrendByDay', () => {
  it('groups log counts by date and sorts chronologically', () => {
    const points = aggregateReportsTrendByDay([
      {
        timestamp: { toDate: () => new Date('2026-12-05T10:00:00') },
        status: 'حاضر',
      },
      {
        timestamp: { toDate: () => new Date('2026-12-05T11:00:00') },
        status: 'غائب',
      },
      {
        timestamp: { toDate: () => new Date('2026-12-06T09:00:00') },
        status: 'متأخر',
      },
    ]);

    expect(points).toEqual([
      { dateKey: '2026-12-05', حاضر: 1, غائب: 1, متأخر: 0, بعذر: 0 },
      { dateKey: '2026-12-06', حاضر: 0, غائب: 0, متأخر: 1, بعذر: 0 },
    ]);
  });

  it('ignores unknown status values instead of corrupting chart buckets', () => {
    const points = aggregateReportsTrendByDay([
      {
        timestamp: { toDate: () => new Date('2026-12-07T08:00:00') },
        status: 'حاضر',
      },
      {
        timestamp: { toDate: () => new Date('2026-12-07T09:00:00') },
        // @ts-expect-error corrupted legacy row
        status: 'INVALID',
      },
    ]);

    expect(points).toEqual([
      { dateKey: '2026-12-07', حاضر: 1, غائب: 0, متأخر: 0, بعذر: 0 },
    ]);
  });
});