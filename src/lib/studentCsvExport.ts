import type { Class, Student } from '../types';

export const STUDENT_EXPORT_HEADERS = [
  'المعرف',
  'الاسم الكامل',
  'الفصل',
  'اسم ولي الأمر',
  'هاتف ولي الأمر',
  'الحالة',
] as const;

export function resolveStudentExportClassName(
  student: Pick<Student, 'classId' | 'className'>,
  classes: ReadonlyArray<Pick<Class, 'id' | 'name'>>
): string {
  return (
    classes.find((c) => c.id === student.classId)?.name ??
    (student.className || 'غير محدد')
  );
}

export function buildStudentExportRow(student: Student, className: string): string[] {
  const status = student.isActive ? 'نشط' : 'غير نشط';
  return [
    student.id,
    student.fullName,
    className,
    student.guardianName || '-',
    student.guardianPhone || '-',
    status,
  ];
}