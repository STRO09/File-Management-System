const FormData = require('form-data');
const fs = require('fs');
const axios = require('axios');

async function uploadFile(filePath) {
    const form = new FormData();
    form.append('file', fs.createReadStream(filePath));

    try {
        const response = await axios.post('http://localhost:5000/api/upload', form, {
            headers: form.getHeaders()
        });
        console.log('Upload successful:', response.data);
    } catch (error) {
        console.error('Upload failed:', error.message);
    }
}

// Upload the test CSV
uploadFile('./test-data.csv');
