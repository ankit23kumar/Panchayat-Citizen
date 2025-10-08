// src/pages/Admin/Documents.jsx

import React, { useState } from 'react'; 
import { getDocumentsByUser, downloadDocument, deleteDocument } from '../../services/api';
import { Button, Table, Form, InputGroup, Modal } from 'react-bootstrap'; // 1. Import Modal

function AdminDocuments() {
  const [documents, setDocuments] = useState([]);
  const [searchUserId, setSearchUserId] = useState('');
  
  // 2. State for managing the delete confirmation modal
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [documentToDelete, setDocumentToDelete] = useState(null);
  
  const fetchDocuments = async (userId) => {
    if (!userId) {
        setDocuments([]);
        return;
    }
    try {
      const data = await getDocumentsByUser(userId);
      setDocuments(data);
    } catch (error) {
      console.error('Error fetching documents:', error);
      setDocuments([]);
    }
  };

  const handleSearch = () => {
    fetchDocuments(searchUserId);
  };

  // SIMPLIFIED 'View' handler
  const handleView = async (docId) => {
    try {
      const blob = await downloadDocument(docId);
      const fileURL = URL.createObjectURL(blob);
      window.open(fileURL, '_blank');
    } catch (error) {
      console.error('Error viewing document:', error);
    }
  };

  // SIMPLIFIED 'Download' handler
  const handleDownload = async (docId, docName) => {
    try {
      const blob = await downloadDocument(docId);
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', docName);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error('Error downloading document:', error);
    }
  };

  // 3. Functions to control the delete modal
  const openDeleteModal = (docId) => {
    setDocumentToDelete(docId);
    setShowDeleteModal(true);
  };

  const closeDeleteModal = () => {
    setDocumentToDelete(null);
    setShowDeleteModal(false);
  };
  
  const confirmDelete = async () => {
    if (documentToDelete) {
        try {
            await deleteDocument(documentToDelete);
            fetchDocuments(searchUserId); // Re-fetch after delete
        } catch (error) {
            console.error('Error deleting document:', error);
        } finally {
            closeDeleteModal();
        }
    }
  };

  return (
    <>
      <div className="container mt-4">
        <h2>📁 Admin - Manage Documents</h2>
        <InputGroup className="mb-3">
          <Form.Control
            type="number"
            placeholder="Enter a User ID to search for documents"
            value={searchUserId}
            onChange={(e) => setSearchUserId(e.target.value)}
          />
          <Button onClick={handleSearch} variant="primary">Search</Button>
        </InputGroup>
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>Doc ID</th>
              <th>Document Name</th>
              <th>User ID</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {documents.length > 0 ? (
              documents.map((doc) => (
                <tr key={doc.id}>
                  <td>{doc.id}</td>
                  <td>{doc.documentName}</td>
                  <td>{doc.user?.id}</td>
                  <td>
                    <Button variant="info" onClick={() => handleView(doc.id)} className="me-2">👁️ View</Button>
                    <Button variant="success" onClick={() => handleDownload(doc.id, doc.documentName)} className="me-2">⬇️ Download</Button>
                    {/* 4. Delete button now opens the modal */}
                    <Button variant="danger" onClick={() => openDeleteModal(doc.id)}>🗑️ Delete</Button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                  <td colSpan="4" className="text-center">No documents found for this User ID.</td>
              </tr>
            )}
          </tbody>
        </Table>
      </div>

      {/* 5. The Delete Confirmation Modal */}
      <Modal show={showDeleteModal} onHide={closeDeleteModal} centered>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Deletion</Modal.Title>
        </Modal.Header>
        <Modal.Body>Are you sure you want to permanently delete this document?</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={closeDeleteModal}>
            Cancel
          </Button>
          <Button variant="danger" onClick={confirmDelete}>
            Delete
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default AdminDocuments;