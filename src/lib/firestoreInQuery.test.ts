import { describe, it, expect } from 'vitest';
import {
  chunkForFirestoreIn,
  FIRESTORE_IN_QUERY_MAX,
  sumChunkQuerySizes,
} from './firestoreInQuery';

describe('chunkForFirestoreIn', () => {
  it('returns empty array for empty input', () => {
    expect(chunkForFirestoreIn([])).toEqual([]);
  });

  it('keeps short lists in a single chunk', () => {
    expect(chunkForFirestoreIn(['a', 'b'])).toEqual([['a', 'b']]);
  });

  it('splits at the Firestore in-query limit (10)', () => {
    const ids = Array.from({ length: 11 }, (_, i) => `c${i}`);
    const chunks = chunkForFirestoreIn(ids);
    expect(chunks).toHaveLength(2);
    expect(chunks[0]).toHaveLength(FIRESTORE_IN_QUERY_MAX);
    expect(chunks[1]).toEqual(['c10']);
  });

  it('rejects invalid chunk sizes', () => {
    expect(() => chunkForFirestoreIn(['x'], 0)).toThrow(/chunkSize/);
  });

  it('splits 20 class ids into two full Firestore-sized chunks', () => {
    const ids = Array.from({ length: 20 }, (_, i) => `class-${i}`);
    const chunks = chunkForFirestoreIn(ids);
    expect(chunks).toHaveLength(2);
    expect(chunks[0]).toHaveLength(FIRESTORE_IN_QUERY_MAX);
    expect(chunks[1]).toHaveLength(FIRESTORE_IN_QUERY_MAX);
  });
});

describe('sumChunkQuerySizes', () => {
  it('aggregates per-chunk query sizes for dashboard totals', () => {
    expect(sumChunkQuerySizes([12, 8, 0])).toBe(20);
    expect(sumChunkQuerySizes([])).toBe(0);
  });
});