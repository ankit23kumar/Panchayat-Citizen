import React, { useEffect, useState } from 'react'; 
import { getDocumentsByUser, downloadDocument, deleteDocument } from '../../services/api';
import { Button, Table, Form, InputGroup } from 'react-bootstrap';

function AdminDocuments() {
  const [documents, setDocuments] = useState([]);
  const [searchUserId, setSearchUserId] = useState('');
  
  // Get user credentials from localStorage
  const username = localStorage.getItem('username');
  const password = localStorage.getItem('password');
  
  const fetchDocuments = async () => {
    try {
      const data = await getDocumentsByUser(searchUserId || 0, username, password);
      setDocuments(data);
    } catch (error) {
      console.error('Error fetching documents:', error);
    }
  };

  const handleDownload = async (docId) => {
    try {
      const data = await downloadDocument(docId, username, password);
      const url = window.URL.createObjectURL(new Blob([data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `document_${docId}.pdf`);
      document.body.appendChild(link);
      link.click();
    } catch (error) {
      console.error('Error downloading document:', error);
    }
  };

  const handleDelete = async (docId) => {
    try {
      await deleteDocument(docId, username, password);
      fetchDocuments();
    } catch (error) {
      console.error('Error deleting document:', error);
    }
  };

  return (
    <div className="container mt-4">
      <h2>📁 Admin - Manage Documents</h2>
      <InputGroup className="mb-3">
        <Form.Control
          type="text"
          placeholder="Search by User ID"
          value={searchUserId}
          onChange={(e) => setSearchUserId(e.target.value)}
        />
        <Button onClick={fetchDocuments} variant="primary">Search</Button>
      </InputGroup>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>#</th>
            <th>Document Name</th>
            <th>User ID</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {documents.map((doc, index) => (
            <tr key={doc.id}>
              <td>{index + 1}</td>
              <td>{doc.documentName}</td>
              <td>{doc.user?.id}</td>
              <td>
                <Button variant="success" onClick={() => handleDownload(doc.id)} className="me-2">⬇️</Button>
                <Button variant="danger" onClick={() => handleDelete(doc.id)}>🗑️</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}

export default AdminDocuments;
