import React from 'react';

const ImagePreview = ({ url, alt }) => {
    return (
        <div className="preview-container">
            <img src={url} alt={alt} loading="lazy" />
        </div>
    );
};

export default ImagePreview;
