import { describe, it, expect } from 'vitest';
import { buildDefaultAttendanceMap } from './attendanceInit';

describe('buildDefaultAttendanceMap', () => {
  it('marks every student present with an empty note', () => {
    expect(
      buildDefaultAttendanceMap([
        { id: 's1' },
        { id: 's2' },
      ])
    ).toEqual({
      s1: { status: 'حاضر', note: '' },
      s2: { status: 'حاضر', note: '' },
    });
  });

  it('returns an empty map when the class has no active students', () => {
    expect(buildDefaultAttendanceMap([])).toEqual({});
  });
});