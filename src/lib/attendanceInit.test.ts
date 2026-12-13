import { describe, it, expect } from 'vitest';
import { buildDefaultAttendanceMap } from './attendanceInit';

describe('buildDefaultAttendanceMap', () => {
  it('marks every student present with empty note', () => {
    const map = buildDefaultAttendanceMap([{ id: 'a' }, { id: 'b' }]);
    expect(map).toEqual({
      a: { status: 'حاضر', note: '' },
      b: { status: 'حاضر', note: '' },
    });
  });

  it('returns empty map when class has no students', () => {
    expect(buildDefaultAttendanceMap([])).toEqual({});
  });
});