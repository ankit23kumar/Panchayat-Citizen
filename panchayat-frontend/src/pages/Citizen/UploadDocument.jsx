import React, { useState } from 'react';
import { uploadDocument } from '../../services/api';
import { Button, Form, Alert } from 'react-bootstrap';

function UploadDocuments() {
  const [file, setFile] = useState(null);
  const [documentName, setDocumentName] = useState('');
  const [uploadStatus, setUploadStatus] = useState('');
  const [username] = useState(localStorage.getItem('username'));
  const [password] = useState(localStorage.getItem('password'));
  const userId = localStorage.getItem('userId');

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file || !documentName) {
      setUploadStatus('⚠️ Please provide both a document name and select a file.');
      return;
    }
  
    try {
      setUploadStatus('⏳ Uploading document...');
      await uploadDocument(file, userId, documentName);
      setUploadStatus('✅ Document uploaded successfully!');
      setFile(null);
      setDocumentName('');
    } catch (error) {
      setUploadStatus('❌ Failed to upload document. Please try again.');
    }
  };
  

  return (
    <div className="container mt-4">
      <h2>📤 Upload Document</h2>
      {uploadStatus && <Alert variant="info">{uploadStatus}</Alert>}
      <Form>
        <Form.Group className="mb-3">
          <Form.Label>Document Name</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter document name"
            value={documentName}
            onChange={(e) => setDocumentName(e.target.value)}
          />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Upload File</Form.Label>
          <Form.Control type="file" onChange={handleFileChange} />
        </Form.Group>
        <Button variant="primary" onClick={handleUpload}>⬆️ Upload</Button>
      </Form>
    </div>
  );
}

export default UploadDocuments;
