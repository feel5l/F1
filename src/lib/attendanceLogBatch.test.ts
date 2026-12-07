import { describe, it, expect } from 'vitest';
import { buildAttendanceLogPayloads } from './attendanceLogBatch';

describe('buildAttendanceLogPayloads', () => {
  it('maps every attendance row to a log with session and teacher attribution', () => {
    expect(
      buildAttendanceLogPayloads(
        {
          st1: { status: 'حاضر', note: '' },
          st2: { status: 'غائب', note: 'مرض' },
        },
        'session-9',
        'class-3',
        'teacher@ghiabi.com'
      )
    ).toEqual([
      {
        studentId: 'st1',
        sessionId: 'session-9',
        classId: 'class-3',
        teacherEmail: 'teacher@ghiabi.com',
        status: 'حاضر',
        note: '',
      },
      {
        studentId: 'st2',
        sessionId: 'session-9',
        classId: 'class-3',
        teacherEmail: 'teacher@ghiabi.com',
        status: 'غائب',
        note: 'مرض',
      },
    ]);
  });

  it('returns no payloads when the class roster is empty', () => {
    expect(buildAttendanceLogPayloads({}, 's', 'c', 't@x.com')).toEqual([]);
  });
});