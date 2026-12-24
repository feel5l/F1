/** Minimum fields required before a student create/update hits Firestore (`isValidStudent`). */
export function canSaveStudentForm(fullName: string, classId: string): boolean {
  return Boolean(fullName.trim() && classId.trim());
}