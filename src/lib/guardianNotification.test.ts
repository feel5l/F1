import { describe, it, expect } from 'vitest';
import { buildGuardianAbsenceWhatsAppMessage } from './guardianNotification';

describe('buildGuardianAbsenceWhatsAppMessage', () => {
  it('includes student name, school, and formatted date', () => {
    const msg = buildGuardianAbsenceWhatsAppMessage('محمد أحمد', '٢ يناير ٢٠٢٧');
    expect(msg).toContain('محمد أحمد');
    expect(msg).toContain('مدرسة زيد بن ثابت');
    expect(msg).toContain('٢ يناير ٢٠٢٧');
    expect(msg).toMatch(/السلام عليكم/);
  });
});