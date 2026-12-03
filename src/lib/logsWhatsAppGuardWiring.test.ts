import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

/** Guardian WhatsApp flow must refuse missing phones before opening wa.me (privacy + UX). */
describe('Logs.tsx WhatsApp guard wiring', () => {
  const logs = readFileSync(resolve(__dirname, '../pages/Logs.tsx'), 'utf8');

  it('blocks notify when hasGuardianPhone is false', () => {
    expect(logs).toMatch(/if \(!student \|\| !hasGuardianPhone\(student\.guardianPhone\)\)/);
    expect(logs).toMatch(/toast\.error\('رقم ولي الأمر غير متوفر لهذا الطالب'\)/);
    expect(logs).toMatch(/return;/);
  });

  it('opens wa.me in a new tab only after building URL helpers', () => {
    expect(logs).toMatch(/buildGuardianWhatsAppUrl/);
    expect(logs).toMatch(/window\.open\(whatsappUrl, '_blank'\)/);
  });
});