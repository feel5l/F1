import { describe, it, expect } from 'vitest';
import { filterStudentsList } from './studentListFilter';
import type { Student } from '../types';

function student(partial: Pick<Student, 'id' | 'fullName' | 'classId'>): Student {
  return {
    className: '',
    guardianName: '',
    guardianPhone: '',
    isActive: true,
    ...partial,
  };
}

const roster: Student[] = [
  student({ id: '1', fullName: 'أحمد علي', classId: 'c-a' }),
  student({ id: '2', fullName: 'سارة محمد', classId: 'c-b' }),
  student({ id: '3', fullName: 'Ahmed Saleh', classId: 'c-a' }),
];

describe('filterStudentsList', () => {
  it('returns all students when search is empty and class is all', () => {
    expect(filterStudentsList(roster, '', 'all')).toHaveLength(3);
  });

  it('filters by class id', () => {
    expect(filterStudentsList(roster, '', 'c-a').map((s) => s.id)).toEqual(['1', '3']);
  });

  it('matches search case-insensitively across Arabic and Latin names', () => {
    expect(filterStudentsList(roster, 'AHMED', 'all').map((s) => s.id)).toEqual(['3']);
    expect(filterStudentsList(roster, 'أحمد', 'all').map((s) => s.id)).toEqual(['1']);
  });

  it('combines search and class filters', () => {
    expect(filterStudentsList(roster, 'ahmed', 'c-a').map((s) => s.id)).toEqual(['3']);
    expect(filterStudentsList(roster, 'سارة', 'c-a')).toHaveLength(0);
  });

});