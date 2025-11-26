import { useState, useEffect } from 'react';
import axios from 'axios';
import FileUpload from './components/FileUpload';
import FileGrid from './components/FileGrid';

const API_BASE_URL = 'http://localhost:5000/api';

function App() {
    const [files, setFiles] = useState([]);
    const [uploading, setUploading] = useState(false);
    const [deletingId, setDeletingId] = useState(null);

    // Fetch all files on component mount
    useEffect(() => {
        fetchFiles();
    }, []);

    const fetchFiles = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/files`);
            setFiles(response.data);
        } catch (error) {
            console.error('Error fetching files:', error);
        }
    };

    const handleFileUpload = async (file) => {
        setUploading(true);

        const formData = new FormData();
        formData.append('file', file);

        try {
            const response = await axios.post(`${API_BASE_URL}/upload`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            // Add the new file to the beginning of the list
            setFiles([response.data.file, ...files]);
        } catch (error) {
            console.error('Error uploading file:', error);
            alert('Failed to upload file. Please try again.');
        } finally {
            setUploading(false);
        }
    };

    const handleFileDelete = async (fileId) => {
        if (!confirm('Are you sure you want to delete this file?')) {
            return;
        }

        setDeletingId(fileId);

        try {
            await axios.delete(`${API_BASE_URL}/files/${fileId}`);
            setFiles(files.filter(file => file.id !== fileId));
        } catch (error) {
            console.error('Error deleting file:', error);
            alert('Failed to delete file. Please try again.');
        } finally {
            setDeletingId(null);
        }
    };

    return (
        <div className="container">
            <header className="header">
                <h1>File Storage System</h1>
                <p>Upload and preview your images, PDFs, and CSV files</p>
            </header>

            <FileUpload onFileUpload={handleFileUpload} uploading={uploading} />

            <FileGrid
                files={files}
                onDelete={handleFileDelete}
                deletingId={deletingId}
            />
        </div>
    );
}

export default App;
