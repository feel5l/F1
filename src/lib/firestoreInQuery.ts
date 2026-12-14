/** Firestore `in` / `array-contains-any` queries allow at most 10 values per clause. */
export const FIRESTORE_IN_QUERY_MAX = 10;

export function chunkForFirestoreIn<T>(
  items: readonly T[],
  maxSize: number = FIRESTORE_IN_QUERY_MAX
): T[][] {
  if (maxSize <= 0) {
    throw new RangeError('maxSize must be positive');
  }
  if (items.length === 0) return [];
  const chunks: T[][] = [];
  for (let i = 0; i < items.length; i += maxSize) {
    chunks.push(items.slice(i, i + maxSize));
  }
  return chunks;
}