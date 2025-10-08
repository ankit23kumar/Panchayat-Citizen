// src/pages/Citizen/UploadDocument.jsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { uploadDocument } from '../../services/api';
import { useAuth } from '../../components/AuthContext';
import { Button, Form, Alert } from 'react-bootstrap';

function UploadDocument() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [selectedFile, setSelectedFile] = useState(null);
  const [documentName, setDocumentName] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  // THIS IS THE REWRITTEN SUBMIT HANDLER
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!selectedFile || !documentName) {
      setError('Both document name and a file are required.');
      return;
    }
    
    if (!user) { 
        setError('You must be logged in to upload a document.');
        return;
    }

    setIsLoading(true);
    try {
      // --- THE FIX IS HERE ---
      // Get the original file extension (e.g., ".png")
      const originalFileName = selectedFile.name;
      const fileExtension = originalFileName.slice(originalFileName.lastIndexOf('.'));
      
      // Combine the user-provided name with the original extension
      const finalDocumentName = documentName + fileExtension;
      // -----------------------

      // Send the complete filename to the backend
      await uploadDocument(selectedFile, finalDocumentName); 
      
      setSuccess('Document uploaded successfully! Redirecting...');
      
      setTimeout(() => {
        navigate('/citizen/documents');
      }, 2000);

    } catch (err) {
      setError(err.response?.data || 'An error occurred during upload.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mt-4">
      <h2>⬆️ Upload New Document</h2>
      <Form onSubmit={handleSubmit}>
        <Form.Group controlId="documentName" className="mb-3">
          <Form.Label>Document Name (without extension)</Form.Label>
          <Form.Control
            type="text"
            placeholder="e.g., Aadhar Card, Birth Certificate"
            value={documentName}
            onChange={(e) => setDocumentName(e.target.value)}
            required
          />
        </Form.Group>

        <Form.Group controlId="documentFile" className="mb-3">
          <Form.Label>Select File</Form.Label>
          <Form.Control
            type="file"
            onChange={handleFileChange}
            required
          />
        </Form.Group>
        
        {error && <Alert variant="danger">{error}</Alert>}
        {success && <Alert variant="success">{success}</Alert>}

        <Button variant="primary" type="submit" disabled={isLoading}>
          {isLoading ? 'Uploading...' : 'Upload'}
        </Button>
      </Form>
    </div>
  );
}

export default UploadDocument;