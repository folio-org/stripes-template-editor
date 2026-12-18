import tokensReducer from './tokens-reducer';

describe('tokens-reducer', () => {
  it('flattens sections into a token to previewValue map', () => {
    const tokens = {
      user: [{ token: 'user.name', previewValue: 'Ann' }],
      item: [{ token: 'item.title', previewValue: 'Book' }, { token: 'item.id', previewValue: 7 }],
    };

    expect(tokensReducer(tokens)).toEqual({ 'user.name': 'Ann', 'item.title': 'Book', 'item.id': 7 });
  });

  it('returns an empty object for no tokens', () => {
    expect(tokensReducer({})).toEqual({});
  });
});
