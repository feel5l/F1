import type { Student } from '../types';

/** Matches Students page list search and class filter. */
export function filterStudentsList(
  students: Student[],
  search: string,
  classFilter: string
): Student[] {
  const q = search.trim().toLowerCase();
  return students.filter((s) => {
    const matchesSearch = !q || s.fullName.toLowerCase().includes(q);
    const matchesClass = classFilter === 'all' || s.classId === classFilter;
    return matchesSearch && matchesClass;
  });
}