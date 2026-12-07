import { describe, it, expect } from 'vitest';
import { chunkForFirestoreIn, FIRESTORE_IN_QUERY_MAX } from './firestoreInQuery';

describe('chunkForFirestoreIn', () => {
  it('returns empty array for no class ids', () => {
    expect(chunkForFirestoreIn([])).toEqual([]);
  });

  it('keeps a single chunk when at or below the Firestore limit', () => {
    const ids = Array.from({ length: FIRESTORE_IN_QUERY_MAX }, (_, i) => `c${i}`);
    expect(chunkForFirestoreIn(ids)).toEqual([ids]);
  });

  it('splits into multiple chunks when teacher has more than 10 classes', () => {
    const ids = Array.from({ length: 11 }, (_, i) => `class-${i}`);
    expect(chunkForFirestoreIn(ids)).toEqual([
      ids.slice(0, 10),
      ids.slice(10),
    ]);
  });

  it('rejects non-positive chunk size', () => {
    expect(() => chunkForFirestoreIn(['a'], 0)).toThrow(RangeError);
  });
});