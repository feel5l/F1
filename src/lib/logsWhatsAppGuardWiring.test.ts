import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

/**
 * WhatsApp notifications must not open a blank chat when guardian phone is missing.
 */
describe('Logs.tsx WhatsApp guard wiring', () => {
  const logs = readFileSync(resolve(__dirname, '../pages/Logs.tsx'), 'utf8');

  it('blocks window.open when hasGuardianPhone fails and shows a toast', () => {
    const notifyFn = logs.match(
      /sendWhatsAppNotification[\s\S]*?if \(!student \|\| !hasGuardianPhone/
    );
    expect(notifyFn).not.toBeNull();
    expect(logs).toMatch(/toast\.error\('رقم ولي الأمر غير متوفر لهذا الطالب'\)/);
    expect(logs).toMatch(/window\.open\(whatsappUrl/);
    const guardBeforeOpen =
      logs.indexOf('hasGuardianPhone') < logs.indexOf('window.open(whatsappUrl');
    expect(guardBeforeOpen).toBe(true);
  });
});