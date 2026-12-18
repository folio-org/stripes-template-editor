import { render, screen } from '@folio/jest-config-stripes/testing-library/react';
import userEvent from '@folio/jest-config-stripes/testing-library/user-event';

import ControlHeader from './ControlHeader';

jest.mock('@folio/stripes/components', () => ({
  Row: ({ children }) => <div>{children}</div>,
  Col: ({ children }) => <div>{children}</div>,
  Button: ({ children, onClick, disabled }) => (
    <button type="button" onClick={onClick} disabled={disabled}>{children}</button>
  ),
}));

const props = { label: 'Body', required: false, onPreviewClick: jest.fn() };

describe('ControlHeader', () => {
  it('renders the label without an asterisk when not required', () => {
    render(<ControlHeader {...props} />);

    expect(screen.getByText('Body')).toBeInTheDocument();
    expect(screen.queryByText('*')).toBeNull();
  });

  it('renders an asterisk when required', () => {
    render(<ControlHeader {...props} required />);

    expect(screen.getByText('*')).toBeInTheDocument();
  });

  it('calls onPreviewClick', async () => {
    render(<ControlHeader {...props} />);
    await userEvent.click(screen.getByRole('button'));

    expect(props.onPreviewClick).toHaveBeenCalled();
  });

  it('disables the preview button', () => {
    render(<ControlHeader {...props} disabled />);

    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('renders extraButton', () => {
    render(<ControlHeader {...props} extraButton={<i>extra</i>} />);

    expect(screen.getByText('extra')).toBeInTheDocument();
  });
});
