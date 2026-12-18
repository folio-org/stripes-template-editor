import { render, screen } from '@folio/jest-config-stripes/testing-library/react';
import userEvent from '@folio/jest-config-stripes/testing-library/user-event';
import { useReactToPrint } from 'react-to-print';

import PreviewModal from './PreviewModal';

const mockPrint = jest.fn();
jest.mock('react-to-print', () => ({
  useReactToPrint: jest.fn(() => mockPrint),
}));

jest.mock('../BackendPreview', () => () => <div>BACKEND-PREVIEW</div>);

jest.mock('@folio/stripes/components', () => ({
  Modal: ({ children, footer }) => <div>{children}{footer}</div>,
  Button: ({ children, onClick }) => <button type="button" onClick={onClick}>{children}</button>,
}));

const baseProps = {
  open: true,
  header: 'Preview',
  previewFormat: { name: 'World' },
  previewTemplate: 'Hello {{name}}',
  onClose: jest.fn(),
};

describe('PreviewModal', () => {
  it('renders the regex-resolved content by default', () => {
    render(<PreviewModal {...baseProps} />);

    expect(screen.getByText('Hello World', { exact: false })).toBeInTheDocument();
    expect(screen.queryByText('BACKEND-PREVIEW')).toBeNull();
  });

  it('renders BackendPreview when previewRenderer is "backend" and the modal is open', () => {
    render(<PreviewModal {...baseProps} previewRenderer="backend" previewContext={{}} />);

    expect(screen.getByText('BACKEND-PREVIEW')).toBeInTheDocument();
  });

  it('does not mount BackendPreview while the modal is closed', () => {
    render(<PreviewModal {...baseProps} open={false} previewRenderer="backend" previewContext={{}} />);

    expect(screen.queryByText('BACKEND-PREVIEW')).toBeNull();
  });

  describe('printing', () => {
    beforeEach(() => jest.clearAllMocks());

    it('shows only a close button when not printable', () => {
      render(<PreviewModal {...baseProps} />);

      expect(screen.getAllByRole('button')).toHaveLength(1);
    });

    it('shows close and print buttons when printable', () => {
      render(<PreviewModal {...baseProps} printable />);

      expect(screen.getAllByRole('button')).toHaveLength(2);
    });

    it('calls onClose from the close button when printable', async () => {
      render(<PreviewModal {...baseProps} printable />);

      await userEvent.click(screen.getByText('stripes-core.button.close'));

      expect(baseProps.onClose).toHaveBeenCalled();
    });

    it('prints via useReactToPrint when the print button is clicked', async () => {
      render(<PreviewModal {...baseProps} printable />);

      await userEvent.click(screen.getByText('stripes-template-editor.print'));

      expect(mockPrint).toHaveBeenCalledTimes(1);
    });

    it('passes the preview container as contentRef', () => {
      const { container } = render(<PreviewModal {...baseProps} printable />);
      const [{ contentRef }] = useReactToPrint.mock.lastCall;

      expect(contentRef.current).toBe(container.querySelector('.editor-preview'));
    });
  });
});
