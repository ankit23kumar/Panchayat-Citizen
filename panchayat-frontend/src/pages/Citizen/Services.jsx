import React, { useState, useEffect } from 'react';
// 1. Import all necessary API functions and Bootstrap components
import { createServiceRequest, getServiceRequestsByUserId } from '../../services/api';
import { useAuth } from '../../components/AuthContext';
import { Form, Button, Table, Spinner, Alert, Badge } from 'react-bootstrap';

function CitizenServices() {
  const { user } = useAuth(); // 2. Get the logged-in user from the context
  
  const [requests, setRequests] = useState([]);
  const [newRequest, setNewRequest] = useState({
    serviceType: '',
    description: '',
  });
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [submitError, setSubmitError] = useState('');

  const fetchRequests = async (userId) => {
    try {
      setLoading(true);
      setError('');
      const data = await getServiceRequestsByUserId(userId);
      setRequests(data);
    } catch (err) {
      console.error('Error fetching service requests:', err);
      setError('Failed to load your service requests. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  // 3. Use useEffect to fetch data only when the user ID is available
  useEffect(() => {
    if (user && user.id) {
      fetchRequests(user.id);
    }
  }, [user]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewRequest({ ...newRequest, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newRequest.serviceType || !newRequest.description) {
      setSubmitError('Both Service Type and Description are required.');
      return;
    }
    setSubmitError('');

    try {
      // 4. Associate the new request with the logged-in user's ID
      const requestData = { 
        ...newRequest, 
        user: { id: user.id }, // Correctly nest the user object
        status: 'Pending' 
      };
      await createServiceRequest(requestData);
      
      // Clear the form and refresh the list of requests
      setNewRequest({ serviceType: '', description: '' });
      await fetchRequests(user.id);
    } catch (err) {
      console.error('Error submitting service request:', err);
      setSubmitError('An error occurred while submitting your request.');
    }
  };

  // Helper function to determine the color of the status badge
  const getStatusVariant = (status) => {
    switch (status?.toLowerCase()) {
        case 'approved': return 'success';
        case 'rejected': return 'danger';
        default: return 'secondary'; // Pending or other statuses
    }
  };

  return (
    <div className="container mt-4">
      <h2>Service Requests</h2>
      
      <div className="card p-4 mb-5 shadow-sm">
        <h3 className="mb-3">Submit a New Request</h3>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Service Type:</Form.Label>
            <Form.Control type="text" name="serviceType" value={newRequest.serviceType} onChange={handleInputChange} placeholder="e.g., Birth Certificate, Water Connection"/>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Description:</Form.Label>
            <Form.Control as="textarea" rows={3} name="description" value={newRequest.description} onChange={handleInputChange} placeholder="Provide specific details about your request"/>
          </Form.Group>
          <Button type="submit" disabled={!newRequest.serviceType || !newRequest.description}>Submit Request</Button>
          {submitError && <Alert variant="danger" className="mt-3">{submitError}</Alert>}
        </Form>
      </div>
      
      <h3>Your Service Requests</h3>
      {loading ? (
        <div className="text-center p-5"><Spinner animation="border" /></div>
      ) : error ? (
        <Alert variant="danger">{error}</Alert>
      ) : (
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>#</th>
              <th>Service Type</th>
              <th>Description</th>
              <th>Status</th>
              <th>Admin Response</th>
            </tr>
          </thead>
          <tbody>
            {requests.length > 0 ? (
              requests.map((req, index) => (
                <tr key={req.service_id}>
                  <td>{index + 1}</td>
                  <td>{req.serviceType}</td>
                  <td>{req.description}</td>
                  <td>
                    <Badge bg={getStatusVariant(req.status)}>
                      {req.status || 'N/A'}
                    </Badge>
                  </td>
                  <td>{req.response || 'No response yet'}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center">You have not submitted any service requests.</td>
              </tr>
            )}
          </tbody>
        </Table>
      )}
    </div>
  );
}

export default CitizenServices;