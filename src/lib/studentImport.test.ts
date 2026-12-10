import { describe, it, expect } from 'vitest';
import {
  buildImportedStudentDocument,
  csvImportStartIndex,
  parseStudentImportRow,
} from './studentImport';

describe('csvImportStartIndex', () => {
  it('skips header row when Arabic or English name column is detected', () => {
    expect(csvImportStartIndex('الاسم الكامل')).toBe(1);
    expect(csvImportStartIndex('Student Name')).toBe(1);
    expect(csvImportStartIndex('أحمد')).toBe(0);
  });
});

describe('parseStudentImportRow', () => {
  it('maps columns and trims fields', () => {
    expect(parseStudentImportRow(['  سارة  ', ' والد ', ' 050 ', 'a@b.com '])).toEqual({
      fullName: 'سارة',
      guardianName: 'والد',
      guardianPhone: '050',
      parentEmail: 'a@b.com',
    });
  });

  it('returns null for empty name rows', () => {
    expect(parseStudentImportRow(['', 'x'])).toBeNull();
    expect(parseStudentImportRow(['   '])).toBeNull();
  });
});

describe('buildImportedStudentDocument', () => {
  it('marks imported students active and binds class metadata', () => {
    const row = parseStudentImportRow(['فاطمة', 'والد', '050', 'p@x.com'])!;
    expect(buildImportedStudentDocument(row, 'class-9', 'الصف 3أ')).toEqual({
      fullName: 'فاطمة',
      classId: 'class-9',
      className: 'الصف 3أ',
      guardianName: 'والد',
      guardianPhone: '050',
      parentEmail: 'p@x.com',
      isActive: true,
    });
  });

  it('defaults className when the class list has not resolved yet', () => {
    const row = parseStudentImportRow(['علي', '', '', ''])!;
    expect(buildImportedStudentDocument(row, 'c1').className).toBe('');
    expect(buildImportedStudentDocument(row, 'c1').isActive).toBe(true);
  });
});