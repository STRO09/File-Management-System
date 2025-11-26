import React, { useState, useEffect } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';

// Set up PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.js`;

const PDFPreview = ({ url }) => {
    const [renderError, setRenderError] = useState(false);

    if (renderError) {
        return (
            <div className="preview-container">
                <div className="preview-placeholder">📄 PDF</div>
            </div>
        );
    }

    try {
        return (
            <div className="preview-container pdf-preview">
                <Document
                    file={url}
                    loading={<div className="preview-placeholder">📄</div>}
                    error={<div className="preview-placeholder">📄 PDF</div>}
                    onLoadError={() => setRenderError(true)}
                >
                    <Page
                        pageNumber={1}
                        width={280}
                        height={170}
                        renderTextLayer={false}
                        renderAnnotationLayer={false}
                        loading={null}
                        error={null}
                        onRenderError={() => setRenderError(true)}
                    />
                </Document>
            </div>
        );
    } catch (error) {
        console.error('PDF render error:', error);
        return (
            <div className="preview-container">
                <div className="preview-placeholder">📄 PDF</div>
            </div>
        );
    }
};

export default PDFPreview;
