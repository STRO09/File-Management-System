import React from 'react';
import FileCard from './FileCard';

const FileGrid = ({ files, onDelete, deletingId }) => {
    if (files.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-state-icon">📂</div>
                <h3>No files uploaded yet</h3>
                <p>Upload your first file to get started</p>
            </div>
        );
    }

    return (
        <div className="file-grid">
            {files.map((file) => (
                <FileCard
                    key={file.id}
                    file={file}
                    onDelete={onDelete}
                    deleting={deletingId === file.id}
                />
            ))}
        </div>
    );
};

export default FileGrid;
