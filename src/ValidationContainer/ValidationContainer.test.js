import { render, screen } from '@folio/jest-config-stripes/testing-library/react';

import ValidationContainer from './ValidationContainer';

jest.mock('@folio/stripes/components', () => ({
  Row: ({ children }) => <div>{children}</div>,
  Col: ({ children, id }) => <div id={id}>{children}</div>,
}));

describe('ValidationContainer', () => {
  it('renders the error', () => {
    render(<ValidationContainer error="Required" />);

    expect(screen.getByText('Required')).toBeInTheDocument();
  });
});
