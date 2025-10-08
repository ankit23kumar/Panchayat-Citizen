import React, { useEffect, useState } from 'react';
// 1. Import the correct API function: 'updateDocument'
import { getDocumentsByUser, downloadDocument, deleteDocument, updateDocument } from '../../services/api';
import { useAuth } from '../../components/AuthContext';
import { Button, Table, Modal, Form, Alert } from 'react-bootstrap'; 
import { Link } from 'react-router-dom';

function Documents() {
  const { user } = useAuth();
  const [documents, setDocuments] = useState([]);
  
  // State for all modals
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [previewContent, setPreviewContent] = useState({ url: '', type: '' });
  
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [documentToDelete, setDocumentToDelete] = useState(null);
  
  // 2. State for the enhanced Edit Modal
  const [showEditModal, setShowEditModal] = useState(false);
  const [documentToEdit, setDocumentToEdit] = useState(null);
  const [newDocumentName, setNewDocumentName] = useState('');
  const [newFile, setNewFile] = useState(null); // State for the optional new file

  const fetchDocuments = async (userId) => {
    try {
      const data = await getDocumentsByUser(userId);
      setDocuments(data);
    } catch (error) {
      console.error('Error fetching documents:', error);
    }
  };

  useEffect(() => {
    if (user?.id) {
      fetchDocuments(user.id);
    }
  }, [user]);

  // --- Modal Handlers ---

  const handleView = async (docId, docName) => {
    try {
      const blob = await downloadDocument(docId);
      const fileURL = URL.createObjectURL(blob);
      const extension = docName?.split('.').pop().toLowerCase();
      let type = 'other';
      if (['png', 'jpg', 'jpeg', 'gif'].includes(extension)) type = 'image';
      else if (extension === 'pdf') type = 'pdf';
      setPreviewContent({ url: fileURL, type: type });
      setShowPreviewModal(true);
    } catch (error) {
      console.error('Error viewing document:', error);
    }
  };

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

  // 3. ENHANCED Edit Modal Logic
  const openEditModal = (doc) => {
    setDocumentToEdit(doc);
    const nameWithoutExtension = doc.documentName.substring(0, doc.documentName.lastIndexOf('.')) || doc.documentName;
    setNewDocumentName(nameWithoutExtension);
    setShowEditModal(true);
  };

  const closeEditModal = () => {
    setShowEditModal(false);
    setDocumentToEdit(null);
    setNewDocumentName('');
    setNewFile(null); // Clear the selected file on close
  };

  const confirmEdit = async () => {
    if (documentToEdit && newDocumentName.trim()) {
      try {
        // Use the new, more powerful 'updateDocument' API function
        await updateDocument(documentToEdit.id, newDocumentName.trim(), newFile);
        fetchDocuments(user.id); // Refresh the list
      } catch (error) {
        console.error('Error updating document:', error);
        alert('Failed to update document. Please try again.');
      } finally {
        closeEditModal();
      }
    }
  };

  // Delete Modal Logic
  const openDeleteModal = (docId) => {
    setDocumentToDelete(docId);
    setShowDeleteModal(true);
  };
  const closeDeleteModal = () => {
    setShowDeleteModal(false);
    setDocumentToDelete(null);
  };
  const confirmDelete = async () => {
    if (documentToDelete) {
        try {
            await deleteDocument(documentToDelete);
            fetchDocuments(user.id);
        } catch (error) {
            console.error('Error deleting document:', error)
        } finally {
            closeDeleteModal();
        }
    }
  };
  
  // Helper for rendering preview content
  const renderPreviewContent = () => {
    if (previewContent.type === 'image') {
      return <img src={previewContent.url} alt="Document Preview" style={{ width: '100%' }} />;
    }
    if (previewContent.type === 'pdf') {
      return <iframe src={previewContent.url} title="PDF Preview" style={{ width: '100%', height: '75vh', border: 'none' }}></iframe>;
    }
    return <Alert variant="info">Preview is not available for this file type.</Alert>;
  };

  return (
    <>
      <div className="container mt-4">
        <h2>📑 Your Documents</h2>
        <Link to="/citizen/upload-documents">
          <Button variant="primary" className="mb-3">⬆️ Upload New Document</Button>
        </Link>
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>#</th>
              <th>Document Name</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {documents.length > 0 ? (
              documents.map((doc, index) => (
                <tr key={doc.id}>
                  <td>{index + 1}</td>
                  <td>{doc.documentName}</td>
                  <td>
                    <Button variant="info" onClick={() => handleView(doc.id, doc.documentName)} className="me-2">👁️ View</Button>
                    <Button variant="success" onClick={() => handleDownload(doc.id, doc.documentName)} className="me-2">⬇️ Download</Button>
                    <Button variant="warning" onClick={() => openEditModal(doc)} className="me-2">✏️ Edit</Button>
                    <Button variant="danger" onClick={() => openDeleteModal(doc.id)}>🗑️ Delete</Button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center">No documents found.</td>
              </tr>
            )}
          </tbody>
        </Table>
      </div>

      {/* --- MODALS --- */}

      <Modal show={showPreviewModal} onHide={() => setShowPreviewModal(false)} size="lg" centered>
        <Modal.Header closeButton><Modal.Title>Document Preview</Modal.Title></Modal.Header>
        <Modal.Body>{renderPreviewContent()}</Modal.Body>
      </Modal>

      {/* 4. The ENHANCED Edit Modal Component */}
      <Modal show={showEditModal} onHide={closeEditModal} centered>
        <Modal.Header closeButton>
          <Modal.Title>Edit Document</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Document Name (extension will be updated automatically)</Form.Label>
            <Form.Control
              type="text"
              value={newDocumentName}
              onChange={(e) => setNewDocumentName(e.target.value)}
            />
          </Form.Group>
          <Form.Group>
            <Form.Label>Replace File (Optional)</Form.Label>
            <Form.Control
              type="file"
              onChange={(e) => setNewFile(e.target.files[0])}
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={closeEditModal}>Cancel</Button>
          <Button variant="primary" onClick={confirmEdit}>Save Changes</Button>
        </Modal.Footer>
      </Modal>

      <Modal show={showDeleteModal} onHide={closeDeleteModal} centered>
        <Modal.Header closeButton><Modal.Title>Confirm Deletion</Modal.Title></Modal.Header>
        <Modal.Body>Are you sure you want to permanently delete this document?</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={closeDeleteModal}>Cancel</Button>
          <Button variant="danger" onClick={confirmDelete}>Delete</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default Documents;