import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const studentsSrc = readFileSync(resolve(__dirname, '../pages/Students.tsx'), 'utf8');

describe('Students page CSV import wiring', () => {
  it('uses shared import helpers instead of duplicated row parsing', () => {
    expect(studentsSrc).toContain('csvImportStartIndex');
    expect(studentsSrc).toContain('parseStudentImportRow');
    expect(studentsSrc).toContain('buildImportedStudentDocument');
    expect(studentsSrc).not.toMatch(/data\[0\]\[0\]\?\.includes\('الاسم'\)/);
  });

  it('requires class selection before CSV import', () => {
    expect(studentsSrc).toMatch(/if \(!file \|\| !importClassId\)/);
    expect(studentsSrc).toContain('يرجى اختيار الفصل أولاً');
  });

  it('filters the table via shared studentListFilter helper', () => {
    expect(studentsSrc).toContain('filterStudentsList');
    expect(studentsSrc).not.toMatch(
      /students\.filter\(s => \{[\s\S]*matchesSearch[\s\S]*matchesClass/
    );
  });
});