/** Sorts class rows by Arabic name (matches Classes page list ordering). */
export function sortClassesByArabicName<T extends { name: string }>(classes: T[]): T[] {
  return [...classes].sort((a, b) => a.name.localeCompare(b.name, 'ar'));
}