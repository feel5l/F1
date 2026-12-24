/** Firestore limits `in` / `array-contains-any` disjunctions to 10 values per query. */
export const FIRESTORE_IN_QUERY_MAX = 10;

/** Splits a list into chunks suitable for Firestore `in` queries. */
export function chunkForFirestoreIn<T>(
  items: readonly T[],
  chunkSize = FIRESTORE_IN_QUERY_MAX
): T[][] {
  if (chunkSize < 1) {
    throw new Error('chunkSize must be at least 1');
  }
  if (items.length === 0) {
    return [];
  }
  const chunks: T[][] = [];
  for (let i = 0; i < items.length; i += chunkSize) {
    chunks.push(items.slice(i, i + chunkSize));
  }
  return chunks;
}

/** Sums document counts from parallel `in`-query chunks (e.g. teacher-scoped student totals). */
export function sumChunkQuerySizes(chunkSizes: readonly number[]): number {
  return chunkSizes.reduce((sum, n) => sum + n, 0);
}