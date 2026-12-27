import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const firebaseSrc = readFileSync(resolve(__dirname, 'firebase.ts'), 'utf8');

describe('firebase client wiring (config + error shaping)', () => {
  it('loads Firebase config from firebase-applet-config.json instead of hardcoded keys', () => {
    expect(firebaseSrc).toContain("from '../../firebase-applet-config.json'");
    expect(firebaseSrc).toContain('initializeApp(firebaseConfig)');
    expect(firebaseSrc).not.toMatch(/apiKey:\s*['"]AIza/);
  });

  it('exposes handleFirestoreError with auth context for permission debugging', () => {
    expect(firebaseSrc).toContain('export function handleFirestoreError');
    expect(firebaseSrc).toContain('auth.currentUser?.uid');
    expect(firebaseSrc).toContain('auth.currentUser?.email');
    expect(firebaseSrc).toMatch(/throw new Error\(JSON\.stringify\(errInfo\)\)/);
  });
});