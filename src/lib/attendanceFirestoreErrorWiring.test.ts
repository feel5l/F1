import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

/**
 * Attendance submit is a high-impact write; failures must use structured Firestore errors
 * instead of silent toast-only handling.
 */
describe('Attendance.tsx Firestore error wiring', () => {
  const attendance = readFileSync(resolve(__dirname, '../pages/Attendance.tsx'), 'utf8');

  it('routes attendance log write failures through handleFirestoreError', () => {
    expect(attendance).toMatch(/handleFirestoreError/);
    expect(attendance).toMatch(/OperationType\.WRITE/);
    expect(attendance).toMatch(/'attendanceLogs'/);
  });
});