import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const classesSrc = readFileSync(resolve(__dirname, '../pages/Classes.tsx'), 'utf8');

describe('Classes page wiring (teacher assignment + staff picker)', () => {
  it('loads staff ordered by fullName for teacher assignment', () => {
    expect(classesSrc).toMatch(
      /query\(collection\(db,\s*'staff'\),\s*orderBy\('fullName'\)\)/
    );
  });

  it('persists teacherEmail on the class document', () => {
    expect(classesSrc).toMatch(/updateDoc\(classRef,\s*\{[\s\S]*teacherEmail:/);
    expect(classesSrc).toMatch(
      /teacherEmail:\s*editingClass\.teacherEmail \|\| ''/
    );
  });

  it('resolves assigned teacher display from staff email match', () => {
    expect(classesSrc).toMatch(
      /staff\.find\(s => s\.email === c\.teacherEmail\)/
    );
    expect(classesSrc).toMatch(/SelectItem key=\{s\.id\} value=\{s\.email\}/);
  });

  it('confirms before delete and uses handleFirestoreError on failure', () => {
    expect(classesSrc).toMatch(/if \(!confirm\('/);
    expect(classesSrc).toMatch(
      /handleFirestoreError\(err,\s*OperationType\.DELETE,\s*'classes'\)/
    );
  });
});