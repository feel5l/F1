import type { Class } from '../types';

/** Stable Arabic-aware sort for class pickers and admin tables. */
export function sortClassesByArabicName(classes: Class[]): Class[] {
  return [...classes].sort((a, b) => a.name.localeCompare(b.name, 'ar'));
}

/** Restricts class list to teacher-assigned rows when the user cannot view all classes. */
export function filterClassesForUser(
  classes: Class[],
  canViewAll: boolean,
  teacherEmail?: string | null
): Class[] {
  if (canViewAll) return classes;
  return classes.filter((c) => c.teacherEmail === teacherEmail);
}