import React, { useEffect, useState } from 'react';
import { createServiceRequest, getServiceRequestsByUserId } from '../../services/api';

const CitizenServices = ({ username, password, userId }) => {
  const [serviceType, setServiceType] = useState('');
  const [description, setDescription] = useState('');
  const [responseMessage, setResponseMessage] = useState('');
  const [serviceRequests, setServiceRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(false);  // Loading state

  // Fetch service requests for the citizen by userId
  useEffect(() => {
    const fetchRequests = async () => {
      if (!userId || !username || !password) {
        setResponseMessage('User is not authenticated.');
        return;
      }

      setIsLoading(true);  // Start loading

      try {
        const requests = await getServiceRequestsByUserId(userId, username, password);
        setServiceRequests(requests);
      } catch (error) {
        setResponseMessage('Error fetching service requests.');
      } finally {
        setIsLoading(false);  // Stop loading
      }
    };

    fetchRequests();
  }, [username, password, userId]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!serviceType || !description) {
      setResponseMessage('Please fill out all fields.');
      return;
    }

    try {
      const requestData = {
        serviceType,
        description,
        status: 'Pending', // Default status for new requests
      };

      setResponseMessage('Submitting service request...');
      await createServiceRequest(requestData, username, password);
      setResponseMessage('Service request submitted successfully!');
      setServiceType('');
      setDescription('');
      
      // Refetch updated requests
      const updatedRequests = await getServiceRequestsByUserId(userId, username, password);
      setServiceRequests(updatedRequests);
    } catch (error) {
      setResponseMessage('Error submitting service request.');
    }
  };

  return (
    <div className="container">
      <h2 className="my-4">Service Requests</h2>
      
      {/* Service Request Form */}
      <h3>Submit a New Request</h3>
      <form onSubmit={handleSubmit} style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '5px' }}>
        <div className="mb-3">
          <label className="form-label">Service Type:</label>
          <input
            type="text"
            className="form-control"
            value={serviceType}
            onChange={(e) => setServiceType(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Description:</label>
          <textarea
            className="form-control"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary" disabled={isLoading || !serviceType || !description}>
          {isLoading ? 'Submitting...' : 'Submit Request'}
        </button>
      </form>
      
      {responseMessage && <p className="mt-3">{responseMessage}</p>}

      {/* Display the list of service requests */}
      <h3 className="my-4">Your Service Requests</h3>
      {isLoading ? (
        <p>Loading service requests...</p>
      ) : (
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Service Type</th>
              <th>Description</th>
              <th>Status</th>
              <th>Response</th>
              <th>Created Date</th>
            </tr>
          </thead>
          <tbody>
            {serviceRequests.length > 0 ? (
              serviceRequests.map((request) => (
                <tr key={request.service_id}>
                  <td>{request.serviceType}</td>
                  <td>{request.description}</td>
                  <td>{request.status}</td>
                  <td>{request.response || 'No response yet'}</td>
                  <td>{request.createdDate ? new Date(request.createdDate).toLocaleString() : 'N/A'}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center">No service requests found.</td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default CitizenServices;
