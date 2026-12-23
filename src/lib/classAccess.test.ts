import { describe, it, expect } from 'vitest';
import { filterClassesForUser, sortClassesByArabicName } from './classAccess';
import type { Class } from '../types';

const classes: Class[] = [
  { id: '1', name: 'A', gradeLevel: '1', teacherEmail: 't1@ghiabi.com' },
  { id: '2', name: 'B', gradeLevel: '1', teacherEmail: 't2@ghiabi.com' },
];

describe('sortClassesByArabicName', () => {
  it('sorts by Arabic locale without mutating the input array', () => {
    const input: Class[] = [
      { id: '2', name: 'ب', gradeLevel: '1', teacherEmail: '' },
      { id: '1', name: 'أ', gradeLevel: '1', teacherEmail: '' },
    ];
    const sorted = sortClassesByArabicName(input);
    expect(sorted.map((c) => c.name)).toEqual(['أ', 'ب']);
    expect(input[0].name).toBe('ب');
  });
});

describe('filterClassesForUser', () => {
  it('returns all classes when canViewAll is true', () => {
    expect(filterClassesForUser(classes, true, 't1@ghiabi.com')).toEqual(classes);
  });

  it('filters to matching teacherEmail only for plain teachers', () => {
    expect(filterClassesForUser(classes, false, 't1@ghiabi.com')).toEqual([classes[0]]);
  });

  it('returns empty when teacher has no assigned classes', () => {
    expect(filterClassesForUser(classes, false, 'unknown@ghiabi.com')).toEqual([]);
  });

  it('returns empty when teacher email is missing', () => {
    expect(filterClassesForUser(classes, false, null)).toEqual([]);
  });
});