import type { Class } from '../types';

export interface StudentFormPayload {
  fullName: string;
  classId: string;
  className: string;
  guardianName: string;
  guardianPhone: string;
  parentEmail: string;
  isActive: boolean;
}

/** Syncs denormalized className from the classes list before Firestore write. */
export function buildStudentSavePayload(
  formData: StudentFormPayload,
  classes: ReadonlyArray<Pick<Class, 'id' | 'name'>>
): StudentFormPayload {
  const selectedClass = classes.find((c) => c.id === formData.classId);
  return {
    ...formData,
    className: selectedClass?.name ?? formData.className,
  };
}