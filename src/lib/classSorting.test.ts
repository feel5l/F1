import { describe, it, expect } from 'vitest';
import { sortClassesByArabicName } from './classSorting';

describe('sortClassesByArabicName', () => {
  it('orders class names using Arabic locale rules', () => {
    const input = [
      { id: '2', name: 'ثالث ب' },
      { id: '1', name: 'أول أ' },
      { id: '3', name: 'ثاني أ' },
    ];
    const expected = [...input].sort((a, b) => a.name.localeCompare(b.name, 'ar'));
    expect(sortClassesByArabicName(input)).toEqual(expected);
  });

  it('does not mutate the input array', () => {
    const input = [{ name: 'ب' }, { name: 'أ' }];
    const copy = [...input];
    sortClassesByArabicName(input);
    expect(input).toEqual(copy);
  });
});