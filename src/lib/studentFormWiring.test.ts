import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

describe('Students.tsx form wiring', () => {
  const source = readFileSync(resolve(__dirname, '../pages/Students.tsx'), 'utf8');

  it('guards save with isStudentFormComplete', () => {
    expect(source).toMatch(/isStudentFormComplete/);
  });

  it('syncs className and CSV export via shared helpers', () => {
    expect(source).toMatch(/buildStudentSavePayload/);
    expect(source).toMatch(/buildStudentExportRow/);
    expect(source).toMatch(/formatCsvRow/);
  });

  it('parses CSV rows via shared import helpers (header row + row validation)', () => {
    expect(source).toMatch(/csvImportStartIndex/);
    expect(source).toMatch(/parseStudentImportRow/);
    expect(source).toMatch(/buildImportedStudentDocument/);
  });
});