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

  it('routes student write/delete failures through handleFirestoreError', () => {
    expect(studentsSrc).toMatch(
      /handleFirestoreError\(err,\s*OperationType\.WRITE,\s*'students'\)/
    );
    expect(studentsSrc).toMatch(
      /handleFirestoreError\(err,\s*OperationType\.DELETE,\s*'students'\)/
    );
  });
});