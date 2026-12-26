import { describe, it, expect } from 'vitest';
import { isValidFirestoreDocumentId } from './firestoreDocumentId';

describe('isValidFirestoreDocumentId', () => {
  it('accepts typical Firestore auto-ids and safe custom ids', () => {
    expect(isValidFirestoreDocumentId('class_3a')).toBe(true);
    expect(isValidFirestoreDocumentId('student-uuid-123')).toBe(true);
  });

  it('rejects empty, overlong, or path-like ids', () => {
    expect(isValidFirestoreDocumentId('')).toBe(false);
    expect(isValidFirestoreDocumentId('a'.repeat(129))).toBe(false);
    expect(isValidFirestoreDocumentId('../escape')).toBe(false);
    expect(isValidFirestoreDocumentId('id with spaces')).toBe(false);
  });
});