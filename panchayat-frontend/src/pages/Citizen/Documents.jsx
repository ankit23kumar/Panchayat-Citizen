import React, { useEffect, useState } from 'react';
import { getDocumentsByUser, downloadDocument, deleteDocument } from '../../services/api';
import { Button, Table } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Documents() {
  const [documents, setDocuments] = useState([]);
  const [username] = useState(localStorage.getItem('username'));
  const [password] = useState(localStorage.getItem('password'));
  const userId = localStorage.getItem('userId');

  const fetchDocuments = async () => {
    try {
      const data = await getDocumentsByUser(userId);
      setDocuments(data);
    } catch (error) {
      console.error('Error fetching documents:', error);
    }
  };
  

  useEffect(() => {
    fetchDocuments();
  }, []);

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
      console.error('Error downloading document:', error.response?.data || error.message);
    }
  };

  const handleDelete = async (docId) => {
    try {
      await deleteDocument(docId, username, password);
      fetchDocuments();
    } catch (error) {
      console.error('Error deleting document:', error.response?.data || error.message);
    }
  };

  return (
    <div className="container mt-4">
      <h2>📑 Your Documents</h2>
      <Link to="/citizen/upload-documents">
        <Button variant="primary" className="mb-3">⬆️ Upload New Document</Button>
      </Link>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>#</th>
            <th>Document Name</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {documents.map((doc, index) => (
            <tr key={doc.id}>
              <td>{index + 1}</td>
              <td>{doc.documentName}</td>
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

export default Documents;
