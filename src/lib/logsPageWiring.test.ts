import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const logsSrc = readFileSync(resolve(__dirname, '../pages/Logs.tsx'), 'utf8');

describe('Logs page wiring (WhatsApp guardian notifications)', () => {
  it('builds parent message and opens wa.me via shared helpers', () => {
    expect(logsSrc).toContain("from '../lib/guardianNotification'");
    expect(logsSrc).toContain('buildGuardianAbsenceWhatsAppMessage');
    expect(logsSrc).toContain('resolveGuardianPhoneDigits');
    expect(logsSrc).toContain('buildWhatsAppUrl');
  });

  it('disables WhatsApp action when guardian phone is missing', () => {
    expect(logsSrc).toMatch(/disabled=\{!student\?\.guardianPhone\}/);
  });
});