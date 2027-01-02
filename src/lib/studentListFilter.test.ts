import { describe, it, expect } from 'vitest';
import type { Student } from '../types';
import { filterStudentsList } from './studentListFilter';

function student(partial: Pick<Student, 'fullName' | 'classId'> & Partial<Student>): Student {
  return {
    id: partial.id ?? 's1',
    className: partial.className ?? '',
    guardianName: partial.guardianName ?? '',
    guardianPhone: partial.guardianPhone ?? '',
    isActive: partial.isActive ?? true,
    ...partial,
  };
}

describe('filterStudentsList', () => {
  const students: Student[] = [
    student({ id: '1', fullName: 'خالد سعود', classId: 'a' }),
    student({ id: '2', fullName: 'نورة أحمد', classId: 'b' }),
    student({ id: '3', fullName: 'عمر خالد', classId: 'a' }),
  ];

  it('filters by class only when search is empty', () => {
    expect(filterStudentsList(students, '', 'a')).toHaveLength(2);
  });

  it('combines name search with class filter', () => {
    const filtered = filterStudentsList(students, 'خالد', 'a');
    expect(filtered.map((s) => s.fullName)).toEqual(['خالد سعود', 'عمر خالد']);
  });

  it('returns none when class does not match', () => {
    expect(filterStudentsList(students, 'نورة', 'a')).toHaveLength(0);
  });
});