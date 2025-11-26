import React, { useState } from 'react';

const FileUpload = ({ onFileUpload, uploading }) => {
    const [dragging, setDragging] = useState(false);

    const handleDragEnter = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragging(true);
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragging(false);
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragging(false);

        const files = e.dataTransfer.files;
        if (files && files.length > 0) {
            onFileUpload(files[0]);
        }
    };

    const handleFileSelect = (e) => {
        const files = e.target.files;
        if (files && files.length > 0) {
            onFileUpload(files[0]);
        }
    };

    return (
        <div
            className={`upload-zone ${dragging ? 'dragging' : ''}`}
            onDragEnter={handleDragEnter}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => document.getElementById('file-input').click()}
        >
            <span className="upload-icon">
                {uploading ? '⏳' : '📁'}
            </span>
            <h3>{uploading ? 'Uploading...' : 'Drop files here or click to browse'}</h3>
            <p>Supports images, PDFs, and CSV files</p>
            <input
                id="file-input"
                type="file"
                onChange={handleFileSelect}
                disabled={uploading}
                accept="image/*,.pdf,.csv"
            />
        </div>
    );
};

export default FileUpload;
