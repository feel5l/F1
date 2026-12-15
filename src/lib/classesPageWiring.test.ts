import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const classesSrc = readFileSync(resolve(__dirname, '../pages/Classes.tsx'), 'utf8');

describe('Classes page wiring (teacher assignment + destructive guards)', () => {
  it('sorts fetched classes with shared Arabic locale helper', () => {
    expect(classesSrc).toContain('sortClassesByArabicName');
  });

  it('persists teacherEmail via Firestore update and surfaces write errors', () => {
    expect(classesSrc).toMatch(/updateDoc\(classRef,\s*\{[\s\S]*teacherEmail:/);
    expect(classesSrc).toMatch(
      /handleFirestoreError\(err,\s*OperationType\.UPDATE,\s*'classes'\)/
    );
  });

  it('confirms before delete and routes delete failures through handleFirestoreError', () => {
    expect(classesSrc).toMatch(/if \(!confirm\('حذف الفصل/);
    expect(classesSrc).toMatch(
      /handleFirestoreError\(err,\s*OperationType\.DELETE,\s*'classes'\)/
    );
  });

  it('assigns teachers from staff list in the assignment dialog', () => {
    expect(classesSrc).toMatch(/teacherEmail: val === "none" \? "" : val/);
    expect(classesSrc).toMatch(/staff\.map\(s =>/);
    expect(classesSrc).toMatch(/<SelectItem key=\{s\.id\} value=\{s\.email\}>/);
  });
});