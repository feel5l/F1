/** Guards attendance session submission (subject/class/teacher and roster must be present). */
export function canSubmitAttendanceSession(
  selectedClass: string,
  subject: string,
  teacherEmail: string | null | undefined,
  studentCount: number
): boolean {
  return Boolean(
    selectedClass.trim() &&
      subject.trim() &&
      teacherEmail?.trim() &&
      studentCount > 0
  );
}