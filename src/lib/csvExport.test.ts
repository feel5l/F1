import { describe, it, expect } from 'vitest';
import { escapeCsvCell, formatCsvRow } from './csvExport';

describe('escapeCsvCell', () => {
  it('quotes cells containing commas', () => {
    expect(escapeCsvCell('مرض, عذر')).toBe('"مرض, عذر"');
  });

  it('doubles embedded quotes', () => {
    expect(escapeCsvCell('قال "نعم"')).toBe('"قال ""نعم"""');
  });

  it('leaves simple values unquoted', () => {
    expect(escapeCsvCell('حاضر')).toBe('حاضر');
  });
});

describe('formatCsvRow', () => {
  it('joins escaped cells for Reports/Students CSV downloads', () => {
    expect(formatCsvRow(['2026-12-07', 'st1', 'غائب', 'ملاحظة, مهمة'])).toBe(
      '2026-12-07,st1,غائب,"ملاحظة, مهمة"'
    );
  });
});