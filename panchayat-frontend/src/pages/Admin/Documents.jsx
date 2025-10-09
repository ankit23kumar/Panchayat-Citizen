import React, { useState, useEffect } from 'react';
// 1. Import the new API function
import { getAllDocuments, downloadDocument, deleteDocument, updateDocument } from '../../services/api';
import { Button, Table, Form, InputGroup, Modal, Alert, Spinner } from 'react-bootstrap';

function AdminDocuments() {
  const [allDocuments, setAllDocuments] = useState([]); // This will be our master list
  const [filteredDocuments, setFilteredDocuments] = useState([]); // This is the list we will display
  const [searchUserId, setSearchUserId] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  
  // State for all three modals
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [previewContent, setPreviewContent] = useState({ url: '', type: '' });

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [documentToDelete, setDocumentToDelete] = useState(null);
  
  const [showEditModal, setShowEditModal] = useState(false);
  const [documentToEdit, setDocumentToEdit] = useState(null);
  const [newDocumentName, setNewDocumentName] = useState('');
  const [newFile, setNewFile] = useState(null);
  
  // This function fetches the master list of all documents
  const fetchAllDocuments = async () => {
    setIsLoading(true);
    try {
      const data = await getAllDocuments();
      setAllDocuments(data);
      setFilteredDocuments(data); // On initial load, the filtered list is the same as the master list
    } catch (error) {
      console.error('Error fetching all documents:', error);
    } finally {
      setIsLoading(false);
    }
  };
  
  // This effect runs only once when the component mounts to load the initial data
  useEffect(() => {
    fetchAllDocuments();
  }, []);

  // The search handler now works as a client-side filter
  const handleFilter = () => {
    const userIdToFilter = searchUserId.trim();
    if (!userIdToFilter) {
      // If the search input is empty, show all documents
      setFilteredDocuments(allDocuments);
    } else {
      // Otherwise, filter the master list based on the user ID
      const filtered = allDocuments.filter(doc => doc.user?.id.toString() === userIdToFilter);
      setFilteredDocuments(filtered);
    }
  };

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
  
  // Edit Modal Logic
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
    setNewFile(null);
  };

  const confirmEdit = async () => {
    if (documentToEdit && newDocumentName.trim()) {
      try {
        await updateDocument(documentToEdit.id, newDocumentName.trim(), newFile);
        // After editing, re-fetch the entire list to ensure data consistency
        await fetchAllDocuments();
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
            // After deleting, re-fetch the entire list
            await fetchAllDocuments();
        } catch (error) {
            console.error('Error deleting document:', error);
        } finally {
            closeDeleteModal();
        }
    }
  };
  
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
        <h2>📁 Admin - Manage Documents</h2>
        
        <InputGroup className="mb-3">
          <Form.Control
            type="number"
            placeholder="Filter by User ID..."
            value={searchUserId}
            onChange={(e) => setSearchUserId(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleFilter()}
          />
          <Button onClick={handleFilter} variant="primary">Filter</Button>
        </InputGroup>

        {isLoading ? (
          <div className="text-center p-5">
            <Spinner animation="border" />
            <p className="mt-2">Loading all documents...</p>
          </div>
        ) : (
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
              {filteredDocuments.length > 0 ? (
                filteredDocuments.map((doc) => (
                  <tr key={doc.id}>
                    <td>{doc.id}</td>
                    <td>{doc.documentName}</td>
                    <td>{doc.user?.id}</td>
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
                      <td colSpan="4" className="text-center">No documents found matching the filter.</td>
                  </tr>
              )}
            </tbody>
          </Table>
        )}
      </div>

      {/* --- MODALS --- */}

      <Modal show={showPreviewModal} onHide={() => setShowPreviewModal(false)} size="lg" centered>
        <Modal.Header closeButton><Modal.Title>Document Preview</Modal.Title></Modal.Header>
        <Modal.Body>{renderPreviewContent()}</Modal.Body>
      </Modal>
      
      <Modal show={showEditModal} onHide={closeEditModal} centered>
        <Modal.Header closeButton><Modal.Title>Edit Document</Modal.Title></Modal.Header>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Document Name (extension will be updated automatically)</Form.Label>
            <Form.Control type="text" value={newDocumentName} onChange={(e) => setNewDocumentName(e.target.value)} />
          </Form.Group>
          <Form.Group>
            <Form.Label>Replace File (Optional)</Form.Label>
            <Form.Control type="file" onChange={(e) => setNewFile(e.target.files[0])} />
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

export default AdminDocuments;