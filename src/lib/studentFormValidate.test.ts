import { describe, it, expect } from 'vitest';
import { canSaveStudentForm } from './studentFormValidate';

describe('canSaveStudentForm', () => {
  it('requires a non-empty name and class id', () => {
    expect(canSaveStudentForm('أحمد', 'class-1')).toBe(true);
    expect(canSaveStudentForm('  سارة  ', '  class-9  ')).toBe(true);
  });

  it('rejects blank or whitespace-only required fields', () => {
    expect(canSaveStudentForm('', 'class-1')).toBe(false);
    expect(canSaveStudentForm('أحمد', '')).toBe(false);
    expect(canSaveStudentForm('   ', 'class-1')).toBe(false);
    expect(canSaveStudentForm('أحمد', '  ')).toBe(false);
  });
});