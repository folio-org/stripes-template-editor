import React, { useRef } from 'react';
import { useReactToPrint } from 'react-to-print';
import PropTypes from 'prop-types';
import { FormattedMessage } from 'react-intl';

import {
  Button,
  Modal,
} from '@folio/stripes/components';

import templateResolver from '../template-resolver';
import buildPreviewContent from '../previewContent';
import BackendPreview from '../BackendPreview';
import css from './PreviewModal.css';

const PreviewModal = ({
  open,
  printable = false,
  previewTemplate = '',
  header,
  previewFormat,
  onClose,
  previewRenderer = 'regex',
  previewContext,
  previewSubject,
  previewTemplateResolver,
}) => {
  const contentRef = useRef(null);
  const print = useReactToPrint({ contentRef });

  const printableFooter = (
    <div className={css.footer}>
      <Button
        data-test-close-tokens-modal
        marginBottom0
        onClick={onClose}
      >
        <FormattedMessage id="stripes-core.button.close" />
      </Button>
      <Button
        data-test-print-modal-template
        buttonStyle="primary"
        marginBottom0
        onClick={print}
      >
        <FormattedMessage id="stripes-template-editor.print" />
      </Button>
    </div>
  );

  const footer = (
    <Button
      buttonStyle="primary"
      marginBottom0
      onClick={onClose}
    >
      <FormattedMessage id="stripes-template-editor.close" />
    </Button>
  );

  const regexContent = buildPreviewContent(templateResolver(previewTemplate)(previewFormat));

  // Only mount BackendPreview while the modal is open, so we do not
  // POST to the backend for a hidden modal. Regex stays the default
  // and is also the fallback when the interface is unavailable.
  const contentComponent = (previewRenderer === 'backend' && open)
    ? (
      <BackendPreview
        templateBody={previewTemplate}
        templateSubject={previewSubject}
        templateResolver={previewTemplateResolver}
        context={previewContext}
        fallback={regexContent}
      />
    )
    : regexContent;

  return (
    <Modal
      open={open}
      label={header}
      id="preview-modal"
      size="medium"
      footer={printable ? printableFooter : footer}
    >
      <div
        className="editor-preview"
        ref={contentRef}
      >
        {contentComponent}
      </div>
    </Modal>
  );
};

PreviewModal.propTypes = {
  open: PropTypes.bool.isRequired,
  printable: PropTypes.bool,
  previewTemplate: PropTypes.string,
  header: PropTypes.node.isRequired,
  previewFormat: PropTypes.object.isRequired,
  onClose: PropTypes.func.isRequired,
  previewRenderer: PropTypes.oneOf(['regex', 'backend']),
  previewContext: PropTypes.object,
  previewSubject: PropTypes.string,
  previewTemplateResolver: PropTypes.string,
};

export default PreviewModal;
