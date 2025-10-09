import React, { useEffect, useState } from 'react';
import { getAllCitizens } from '../../services/api';
import { Table, Spinner, Alert } from 'react-bootstrap';
// We no longer need useAuth because this API call doesn't require the current user's info,
// just a valid session, which is handled automatically by api.js.

function CitizenLog() {
  const [citizens, setCitizens] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    // A self-calling async function to fetch data when the component loads.
    (async () => {
      try {
        setLoading(true);
        // The API call is now much simpler.
        const data = await getAllCitizens();
        setCitizens(data);
      } catch (err) {
        console.error('Error fetching citizen logs:', err);
        setError('Failed to fetch citizen logs. Please try again later.');
      } finally {
        setLoading(false);
      }
    })();
  }, []); // The empty array [] means this effect runs only once.

  if (loading) {
    return (
      <div className="container mt-4 text-center">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
        <p>Loading citizen data...</p>
      </div>
    );
  }

  if (error) {
    return (
        <div className="container mt-4">
            <Alert variant="danger">{error}</Alert>
        </div>
    );
  }

  return (
    <div className="container mt-4">
      <h2>📝 Citizen Logs</h2>
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>#</th>
            <th>User ID</th> {/* 1. ADDED User ID column */}
            <th>Citizen Name</th>
            <th>Email</th>
            <th>Mobile Number</th>
          </tr>
        </thead>
        <tbody>
          {citizens.length > 0 ? (
            citizens.map((citizen, index) => (
              <tr key={citizen.id}>
                <td>{index + 1}</td>
                <td>{citizen.id}</td> {/* 2. Display the citizen's ID */}
                <td>{citizen.username}</td>
                <td>{citizen.email || 'N/A'}</td> {/* Add fallback for missing data */}
                <td>{citizen.mobileNumber || 'N/A'}</td>
              </tr>
            ))
          ) : (
            <tr>
                <td colSpan="5" className="text-center">No citizen data found.</td>
            </tr>
          )}
        </tbody>
      </Table>
    </div>
  );
}

export default CitizenLog;