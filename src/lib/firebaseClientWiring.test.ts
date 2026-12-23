import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const firebaseSrc = readFileSync(resolve(__dirname, 'firebase.ts'), 'utf8');

describe('firebase client wiring (config + structured errors)', () => {
  it('loads frontend Firebase config from firebase-applet-config.json only', () => {
    expect(firebaseSrc).toContain("from '../../firebase-applet-config.json'");
    expect(firebaseSrc).not.toMatch(/apiKey:\s*['"]AIza/);
    expect(firebaseSrc).not.toMatch(/process\.env\./);
  });

  it('delegates Firestore error shaping to firestoreErrorInfo (not duplicated in firebase.ts)', () => {
    expect(firebaseSrc).toContain('buildFirestoreErrorInfo');
    expect(firebaseSrc).toContain("from './firestoreErrorInfo'");
    expect(firebaseSrc).not.toMatch(/export enum OperationType/);
    expect(firebaseSrc).toMatch(
      /export function handleFirestoreError\(error: unknown, operationType: OperationType/
    );
  });

  it('re-exports OperationType for pages that route writes through handleFirestoreError', () => {
    expect(firebaseSrc).toMatch(/export \{ OperationType/);
  });

  it('probes Firestore on load inside try/catch (avoids unhandled rejection on offline clients)', () => {
    expect(firebaseSrc).toMatch(/async function testConnection\(\)/);
    expect(firebaseSrc).toMatch(/try \{[\s\S]*getDocFromServer/);
    expect(firebaseSrc).toMatch(/catch \(error\)/);
    expect(firebaseSrc).toMatch(/testConnection\(\)/);
  });
});