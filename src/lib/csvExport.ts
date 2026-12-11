/** RFC-style quoting so commas and quotes in student names/notes do not break exports. */
export function escapeCsvCell(value: string): string {
  if (/[",\n\r]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

export function formatCsvRow(cells: string[]): string {
  return cells.map((cell) => escapeCsvCell(cell)).join(',');
}