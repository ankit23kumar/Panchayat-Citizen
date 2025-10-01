import React, { useEffect, useState } from 'react';
import { getAllCitizens } from '../../services/api';
import { Table, Spinner, Alert } from 'react-bootstrap';

function CitizenLog() {
  const [citizens, setCitizens] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const username = 'admin'; // Retrieve this from your app's authentication context or storage
  const password = 'password'; // Same for password, ideally from a secure source
  const token = localStorage.getItem('token'); // Use token if available

  useEffect(() => {
    fetchCitizens();
  }, []);

  const fetchCitizens = async () => {
    setLoading(true);
    try {
      const data = await getAllCitizens(username, password); // Pass username and password for Basic Auth
      setCitizens(data);
    } catch (err) {
      console.error('Error fetching citizen logs:', err);
      setError('Failed to fetch citizen logs. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4">
      <h2>📝 Citizen Logs</h2>
      {loading ? (
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      ) : error ? (
        <Alert variant="danger">{error}</Alert>
      ) : (
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>#</th>
              <th>Citizen Name</th>
              <th>Email</th>
              <th>Mobile Number</th>
              <th>Registration Date</th>
            </tr>
          </thead>
          <tbody>
            {citizens.map((citizen, index) => (
              <tr key={citizen.id}>
                <td>{index + 1}</td>
                <td>{citizen.username}</td>
                <td>{citizen.email}</td>
                <td>{citizen.mobileNumber}</td>
                <td>{new Date(citizen.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </div>
  );
}

export default CitizenLog;
