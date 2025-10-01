import React, { useEffect, useState } from 'react';
import { getAllServiceRequests, respondToRequest } from '../../services/api';

const AdminServices = ({ username, password }) => {
  const [serviceRequests, setServiceRequests] = useState([]);
  const [response, setResponse] = useState('');

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const requests = await getAllServiceRequests(username, password);
        setServiceRequests(requests);
      } catch (error) {
        setResponse('Error fetching service requests.');
      }
    };
    
    fetchRequests();
  }, [username, password]);

  const handleResponse = async (id, adminResponse, status) => {
    try {
      await respondToRequest(id, adminResponse, status, username, password);
      setResponse('Response updated successfully!');
      // Refetch the service requests after responding
      const updatedRequests = await getAllServiceRequests(username, password);
      setServiceRequests(updatedRequests);
    } catch (error) {
      setResponse('Error responding to request.');
    }
  };

  return (
    <div className="container">
      <h2 className="my-4">Service Requests</h2>
      {response && <div className="alert alert-info">{response}</div>}
      <table className="table table-bordered table-striped">
        <thead className="thead-dark">
          <tr>
            <th>Service Type</th>
            <th>Description</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {serviceRequests.map((request) => (
            <tr key={request.service_id}>
              <td>{request.serviceType}</td>
              <td>{request.description}</td>
              <td>
                <span
                  className={`badge ${
                    request.status === 'Pending' ? 'badge-warning' : 
                    request.status === 'Approved' ? 'badge-success' : 'badge-danger'
                  }`}
                >
                  {request.status}
                </span>
              </td>
              <td>
                {request.status === 'Pending' && (
                  <>
                    <button
                      className="btn btn-success me-2"
                      onClick={() => handleResponse(request.service_id, 'Approved', 'Approved')}
                    >
                      Approve
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={() => handleResponse(request.service_id, 'Rejected', 'Rejected')}
                    >
                      Reject
                    </button>
                  </>
                )}
                {request.status === 'Approved' && <span className="text-success">Approved</span>}
                {request.status === 'Rejected' && <span className="text-danger">Rejected</span>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminServices;
