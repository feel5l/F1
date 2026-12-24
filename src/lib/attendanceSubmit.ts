/** Guards attendance session submission (subject/class/teacher must be present). */
export function canSubmitAttendanceSession(
  selectedClass: string,
  subject: string,
  teacherEmail: string | null | undefined,
  rosterSize = 0
): boolean {
  return Boolean(
    selectedClass.trim() && subject.trim() && teacherEmail?.trim() && rosterSize > 0
  );
}