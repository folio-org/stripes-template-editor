import { render, screen } from '@folio/jest-config-stripes/testing-library/react';
import userEvent from '@folio/jest-config-stripes/testing-library/user-event';

import TokensModal from './TokensModal';

jest.mock('@folio/stripes/components', () => ({
  Modal: ({ children, footer }) => <div>{children}{footer}</div>,
  Button: ({ children, onClick, disabled }) => (
    <button type="button" onClick={onClick} disabled={disabled}>{children}</button>
  ),
}));

const List = ({ onSectionInit, onTokenSelect }) => (
  <>
    <button type="button" onClick={() => onSectionInit('s', 'tag')}>init</button>
    <button type="button" onClick={() => onTokenSelect('tok', true, 's')}>select</button>
  </>
);

const props = {
  isOpen: true,
  list: List,
  tokens: {},
  selectedCategory: 'c',
  onAdd: jest.fn(),
  onCancel: jest.fn(),
};

describe('TokensModal', () => {
  beforeEach(() => jest.clearAllMocks());

  it('disables add until a token is selected', async () => {
    render(<TokensModal {...props} />);
    const add = () => screen.getByRole('button', { name: 'stripes-template-editor.addToken' });

    expect(add()).toBeDisabled();
    await userEvent.click(screen.getByText('init'));
    expect(add()).toBeDisabled();
    await userEvent.click(screen.getByText('select'));
    expect(add()).toBeEnabled();
  });

  it('calls onAdd with selected sections and closes', async () => {
    render(<TokensModal {...props} />);
    await userEvent.click(screen.getByText('init'));
    await userEvent.click(screen.getByText('select'));
    await userEvent.click(screen.getByRole('button', { name: 'stripes-template-editor.addToken' }));

    expect(props.onAdd).toHaveBeenCalledWith({ s: { tokens: ['tok'], isLoopSelected: false, tag: 'tag' } });
    expect(props.onCancel).toHaveBeenCalled();
  });

  it('calls onCancel from the cancel button', async () => {
    render(<TokensModal {...props} />);
    await userEvent.click(screen.getByRole('button', { name: 'stripes-core.button.cancel' }));

    expect(props.onCancel).toHaveBeenCalled();
    expect(props.onAdd).not.toHaveBeenCalled();
  });
});
