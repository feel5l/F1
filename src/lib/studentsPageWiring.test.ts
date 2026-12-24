import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const studentsSrc = readFileSync(resolve(__dirname, '../pages/Students.tsx'), 'utf8');

describe('Students page wiring (import/export + Firestore errors)', () => {
  it('filters the table with filterStudentsList', () => {
    expect(studentsSrc).toContain("from '../lib/studentListFilter'");
    expect(studentsSrc).toMatch(/filterStudentsList\(/);
  });

  it('uses shared CSV and import helpers for export and bulk import', () => {
    expect(studentsSrc).toContain('formatCsvRow');
    expect(studentsSrc).toContain('parseStudentImportRow');
    expect(studentsSrc).toContain('buildImportedStudentDocument');
    expect(studentsSrc).toContain('csvImportStartIndex');
  });

  it('requires a target class before CSV import and wires imported rows to that class', () => {
    expect(studentsSrc).toMatch(/if \(!file \|\| !importClassId\)/);
    expect(studentsSrc).toMatch(/if \(!importClassId\) toast\.error\('يرجى اختيار الفصل أولاً'\)/);
    expect(studentsSrc).toMatch(
      /buildImportedStudentDocument\(parsed,\s*importClassId,\s*selectedClass\?\.name \|\| ''\)/
    );
    expect(studentsSrc).toMatch(/disabled=\{!importClassId \|\| importLoading\}/);
  });

  it('gates student save with canSaveStudentForm before Firestore writes', () => {
    expect(studentsSrc).toContain("from '../lib/studentFormValidate'");
    expect(studentsSrc).toMatch(/if \(!canSaveStudentForm\(formData\.fullName,\s*formData\.classId\)\)/);
  });

  it('routes student write/delete failures through handleFirestoreError', () => {
    expect(studentsSrc).toMatch(
      /handleFirestoreError\(err,\s*OperationType\.WRITE,\s*'students'\)/
    );
    expect(studentsSrc).toMatch(
      /handleFirestoreError\(err,\s*OperationType\.DELETE,\s*'students'\)/
    );
  });
});