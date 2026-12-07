import { describe, it, expect } from 'vitest';
import {
  buildStudentExportRow,
  resolveStudentExportClassName,
  STUDENT_EXPORT_HEADERS,
} from './studentCsvExport';
import type { Student } from '../types';

const student: Student = {
  id: 's1',
  fullName: 'أحمد',
  classId: 'c1',
  className: '',
  guardianName: '',
  guardianPhone: '050',
  isActive: false,
};

describe('resolveStudentExportClassName', () => {
  it('prefers live class name from the classes list', () => {
    expect(resolveStudentExportClassName(student, [{ id: 'c1', name: '3أ' }])).toBe('3أ');
  });

  it('falls back to stored className or placeholder', () => {
    expect(resolveStudentExportClassName({ ...student, className: 'قديم' }, [])).toBe('قديم');
    expect(resolveStudentExportClassName(student, [])).toBe('غير محدد');
  });
});

describe('buildStudentExportRow', () => {
  it('maps Arabic active status and guardian placeholders', () => {
    expect(buildStudentExportRow(student, '3أ')).toEqual([
      's1',
      'أحمد',
      '3أ',
      '-',
      '050',
      'غير نشط',
    ]);
  });

  it('exports a stable header row contract', () => {
    expect(STUDENT_EXPORT_HEADERS).toHaveLength(6);
  });
});