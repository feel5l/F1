import { describe, it, expect } from 'vitest';
import { buildAttendanceLogPayloads } from './attendanceLogBatch';

describe('buildAttendanceLogPayloads', () => {
  it('maps each roster row to a log payload with shared session/class/teacher', () => {
    const payloads = buildAttendanceLogPayloads(
      {
        s1: { status: 'حاضر', note: '' },
        s2: { status: 'غائب', note: 'مرض' },
      },
      'session-9',
      'class-3',
      'teacher@ghiabi.com'
    );

    expect(payloads).toHaveLength(2);
    expect(payloads[0]).toEqual({
      studentId: 's1',
      sessionId: 'session-9',
      classId: 'class-3',
      teacherEmail: 'teacher@ghiabi.com',
      status: 'حاضر',
      note: '',
    });
    expect(payloads[1].note).toBe('مرض');
  });

  it('returns an empty list when the roster map is empty', () => {
    expect(buildAttendanceLogPayloads({}, 's', 'c', 't@ghiabi.com')).toEqual([]);
  });

  it('coalesces missing notes to empty strings for Firestore isValidLog', () => {
    const payloads = buildAttendanceLogPayloads(
      { s1: { status: 'حاضر', note: undefined as unknown as string } },
      'session-1',
      'class-1',
      't@ghiabi.com'
    );
    expect(payloads[0].note).toBe('');
  });
});