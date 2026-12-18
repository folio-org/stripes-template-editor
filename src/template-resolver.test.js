import templateResolver from './template-resolver';

describe('templateResolver', () => {
  it('replaces string and number placeholders', () => {
    expect(templateResolver('{{a}} and {{b}}')({ a: 'x', b: 2 })).toBe('x and 2');
  });

  it('replaces missing keys and non-string/number values with an empty string', () => {
    expect(templateResolver('[{{a}}][{{b}}][{{c}}]')({ a: {}, b: null })).toBe('[][][]');
  });

  it('leaves text without placeholders unchanged', () => {
    expect(templateResolver('plain')({})).toBe('plain');
  });
});
