import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const classesSrc = readFileSync(resolve(__dirname, '../pages/Classes.tsx'), 'utf8');

describe('Classes page wiring', () => {
  it('sorts fetched classes with shared Arabic locale helper', () => {
    expect(classesSrc).toContain("from '../lib/classSorting'");
    expect(classesSrc).toContain('sortClassesByArabicName');
  });

  it('routes Firestore failures through handleFirestoreError on mutations', () => {
    expect(classesSrc).toContain('handleFirestoreError');
    expect(classesSrc).toMatch(/OperationType\.UPDATE/);
    expect(classesSrc).toMatch(/OperationType\.DELETE/);
  });
});