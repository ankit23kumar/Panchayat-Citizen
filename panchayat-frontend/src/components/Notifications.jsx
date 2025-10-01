import React, { useEffect, useState } from 'react'; 
import { getNotifications } from '../services/api';

function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const data = await getNotifications(); // Ensure `getNotifications` is properly configured in your API service
        setNotifications(data); // Update state with fetched notifications
      } catch (error) {
        console.error('Error fetching notifications:', error);
        setError('Failed to fetch notifications. Please try again later.');
      }
    };

    fetchNotifications();
  }, []);

  return (
    <div className="notifications mt-4">
      <h4>Notifications</h4>
      {error && <div className="alert alert-danger">{error}</div>}
      {notifications.length > 0 ? (
        <div className="table-responsive">
          <table className="table table-bordered table-striped">
            <thead className="table-dark">
              <tr>
                <th scope="col">#</th>
                <th scope="col">Title</th>
                <th scope="col">Message</th>
                <th scope="col">Date</th>
              </tr>
            </thead>
            <tbody>
              {notifications.map((note, index) => (
                <tr key={note.id}>
                  <td>{index + 1}</td>
                  <td>{note.title}</td>
                  <td>{note.message}</td>
                  <td>{new Date(note.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="alert alert-info">No new notifications</div>
      )}
    </div>
  );
}

export default Notifications;
