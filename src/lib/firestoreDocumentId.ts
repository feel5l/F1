/** Mirrors `isValidId` in firestore.rules — keeps client ids aligned with security rules. */
const FIRESTORE_ID_PATTERN = /^[a-zA-Z0-9_-]+$/;
const MAX_FIRESTORE_ID_LENGTH = 128;

export function isValidFirestoreDocumentId(id: string): boolean {
  return (
    id.length > 0 &&
    id.length <= MAX_FIRESTORE_ID_LENGTH &&
    FIRESTORE_ID_PATTERN.test(id)
  );
}