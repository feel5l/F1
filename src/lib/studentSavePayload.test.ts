import { describe, it, expect } from 'vitest';
import { buildStudentSavePayload } from './studentSavePayload';

const form = {
  fullName: 'سارة',
  classId: 'c1',
  className: '',
  guardianName: 'والد',
  guardianPhone: '050',
  parentEmail: '',
  isActive: true,
};

describe('buildStudentSavePayload', () => {
  it('fills className from the classes collection when selected', () => {
    expect(
      buildStudentSavePayload(form, [{ id: 'c1', name: 'الصف 2ب' }]).className
    ).toBe('الصف 2ب');
  });

  it('keeps existing className when the class list is stale or missing', () => {
    expect(buildStudentSavePayload({ ...form, className: 'قديم' }, []).className).toBe(
      'قديم'
    );
  });
});