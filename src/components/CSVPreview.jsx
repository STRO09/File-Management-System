import React, { useState, useEffect } from 'react';
import Papa from 'papaparse';
import axios from 'axios';

const CSVPreview = ({ url }) => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let mounted = true;

        const fetchAndParseCSV = async () => {
            try {
                const response = await axios.get(url);
                if (mounted) {
                    Papa.parse(response.data, {
                        complete: (results) => {
                            if (mounted && results.data) {
                                // Get first 4 rows for preview
                                const previewData = results.data
                                    .slice(0, 4)
                                    .filter(row => row && row.some(cell => cell && String(cell).trim() !== ''));
                                setData(previewData);
                            }
                            if (mounted) setLoading(false);
                        },
                        error: () => {
                            if (mounted) setLoading(false);
                        }
                    });
                }
            } catch (err) {
                if (mounted) setLoading(false);
            }
        };

        fetchAndParseCSV();

        return () => {
            mounted = false;
        };
    }, [url]);

    if (loading) {
        return (
            <div className="preview-container">
                <div className="preview-placeholder">📊</div>
            </div>
        );
    }

    if (!data || data.length === 0) {
        return (
            <div className="preview-container">
                <div className="preview-placeholder">📊 CSV</div>
            </div>
        );
    }

    try {
        const headers = data[0] || [];
        const rows = data.slice(1);

        return (
            <div className="preview-container csv-preview">
                <table className="csv-table">
                    <thead>
                        <tr>
                            {headers.slice(0, 4).map((header, index) => (
                                <th key={index}>{String(header)}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((row, rowIndex) => (
                            <tr key={rowIndex}>
                                {row.slice(0, 4).map((cell, cellIndex) => (
                                    <td key={cellIndex}>{String(cell)}</td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        );
    } catch (error) {
        console.error('CSV render error:', error);
        return (
            <div className="preview-container">
                <div className="preview-placeholder">📊 CSV</div>
            </div>
        );
    }
};

export default CSVPreview;
