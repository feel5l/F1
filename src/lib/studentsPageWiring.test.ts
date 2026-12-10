import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const studentsSrc = readFileSync(resolve(__dirname, '../pages/Students.tsx'), 'utf8');

describe('Students page wiring (search, CSV import/export)', () => {
  it('filters the table with filterStudentsList', () => {
    expect(studentsSrc).toContain('filterStudentsList');
  });

  it('exports CSV rows through formatCsvRow', () => {
    expect(studentsSrc).toContain('formatCsvRow');
    expect(studentsSrc).toMatch(/formatCsvRow\(e\.map\(String\)\)/);
  });

  it('imports rows via shared studentImport helpers and csvImportStartIndex', () => {
    expect(studentsSrc).toContain('parseStudentImportRow');
    expect(studentsSrc).toContain('buildImportedStudentDocument');
    expect(studentsSrc).toContain('csvImportStartIndex');
    expect(studentsSrc).toMatch(
      /const parsed = parseStudentImportRow\(data\[i\]\)/
    );
    expect(studentsSrc).toMatch(
      /buildImportedStudentDocument\(parsed,\s*importClassId/
    );
  });

  it('surfaces Firestore failures through handleFirestoreError on destructive ops', () => {
    expect(studentsSrc).toContain('handleFirestoreError');
    expect(studentsSrc).toContain('OperationType');
  });
});