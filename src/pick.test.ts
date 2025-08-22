import { describe, expect, it } from 'vitest';
import { pick } from './pick.js';

describe('pick', () => {
  it('should pick specified properties', () => {
    expect(pick({ a: 1, b: 2 }, ['a'])).toEqual({ a: 1 });
  });
});
