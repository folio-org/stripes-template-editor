import {
  ADD_TOKEN,
  REMOVE_TOKEN,
  RESET_TOKENS,
  SETUP_SECTION,
  TOGGLE_LOOP,
  tokensReducer,
} from '.';

const setup = tokensReducer({}, { type: SETUP_SECTION, payload: { section: 's', tag: 't' } });

describe('TokensModal tokensReducer', () => {
  it('sets up a section', () => {
    expect(setup).toEqual({ s: { tokens: [], isLoopSelected: false, tag: 't' } });
  });

  it('adds and removes tokens', () => {
    const added = tokensReducer(setup, { type: ADD_TOKEN, payload: { section: 's', token: 'a' } });
    expect(added.s.tokens).toEqual(['a']);

    const removed = tokensReducer(added, { type: REMOVE_TOKEN, payload: { section: 's', token: 'a' } });
    expect(removed.s.tokens).toEqual([]);
  });

  it('toggles the loop flag', () => {
    const state = tokensReducer(setup, { type: TOGGLE_LOOP, payload: { section: 's', isLoopSelected: true } });
    expect(state.s.isLoopSelected).toBe(true);
  });

  it('resets', () => {
    expect(tokensReducer(setup, { type: RESET_TOKENS })).toEqual({});
  });

  it('ignores unknown actions', () => {
    expect(tokensReducer(setup, { type: 'nope' })).toBe(setup);
  });
});
