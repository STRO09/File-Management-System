import React from 'react';
import ImagePreview from './ImagePreview';
import PDFPreview from './PDFPreview';
import CSVPreview from './CSVPreview';

const FileCard = ({ file, onDelete, deleting }) => {
    const formatFileSize = (bytes) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    const renderPreview = () => {
        const mimeType = file.mimeType.toLowerCase();

        if (mimeType.startsWith('image/')) {
            return <ImagePreview url={file.url} alt={file.originalName} />;
        } else if (mimeType === 'application/pdf') {
            return <PDFPreview url={file.url} />;
        } else if (mimeType === 'text/csv' || file.originalName.endsWith('.csv')) {
            return <CSVPreview url={file.url} />;
        } else {
            return (
                <div className="preview-container">
                    <div className="preview-placeholder">📄</div>
                </div>
            );
        }
    };

    return (
        <div className="file-card">
            <div> {renderPreview()}</div>

            <div className="file-info">
                <h3 className="file-name" title={file.originalName}>
                    {file.originalName}
                </h3>

                <div className="file-meta">
                    <span className="file-size">
                        📦 {formatFileSize(file.size)}
                    </span>
                    <span className="file-date">
                        📅 {formatDate(file.uploadDate)}
                    </span>
                </div>

                <div className="file-actions">
                    <button
                        className="btn btn-primary"
                        onClick={() => window.open(file.url, '_blank')}
                    >
                        📂 Open
                    </button>
                    <button
                        className="btn btn-danger"
                        onClick={() => onDelete(file.id)}
                        disabled={deleting}
                    >
                        {deleting ? (
                            <>
                                <span className="loading"></span>
                                Deleting...
                            </>
                        ) : (
                            <>
                                🗑️ Delete
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FileCard;
