import type { Student } from '../types';

/** Search + class filter for the Students table (case-insensitive name match). */
export function filterStudentsList(
  students: Student[],
  search: string,
  classFilter: string
): Student[] {
  return students.filter((s) => {
    const matchesSearch = s.fullName.toLowerCase().includes(search.toLowerCase());
    const matchesClass = classFilter === 'all' || s.classId === classFilter;
    return matchesSearch && matchesClass;
  });
}