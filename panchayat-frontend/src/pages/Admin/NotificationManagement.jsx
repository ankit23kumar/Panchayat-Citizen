import React, { useEffect, useState } from 'react';
import { getNotifications, createNotification, deleteNotification } from '../../services/api';

function NotificationManagement() {
  const [notifications, setNotifications] = useState([]);
  const [newNotification, setNewNotification] = useState({ title: '', message: '', targetAudience: 'all' });

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const data = await getNotifications(localStorage.getItem('token'));
      setNotifications(data);
    } catch (error) {
      console.error('Error fetching notifications:', error);
    }
  };

  const handleCreateNotification = async () => {
    try {
      await createNotification(newNotification, localStorage.getItem('token'));
      setNewNotification({ title: '', message: '', targetAudience: 'all' });
      fetchNotifications();
    } catch (error) {
      console.error('Error creating notification:', error);
    }
  };

  const handleDeleteNotification = async (id) => {
    try {
      await deleteNotification(id, localStorage.getItem('token'));
      fetchNotifications();
    } catch (error) {
      console.error('Error deleting notification:', error);
    }
  };

  return (
    <div>
      <h2>Notification Management</h2>
      <div className="mb-4">
        <input type="text" placeholder="Title" value={newNotification.title} onChange={(e) => setNewNotification({ ...newNotification, title: e.target.value })} className="form-control mb-2" />
        <textarea placeholder="Message" value={newNotification.message} onChange={(e) => setNewNotification({ ...newNotification, message: e.target.value })} className="form-control mb-2" />
        <select value={newNotification.targetAudience} onChange={(e) => setNewNotification({ ...newNotification, targetAudience: e.target.value })} className="form-select mb-2">
          <option value="all">All</option>
          <option value="citizen">Citizens</option>
        </select>
        <button onClick={handleCreateNotification} className="btn btn-primary">Add Notification</button>
      </div>
      <ul className="list-group">
        {notifications.map((note) => (
          <li key={note.id} className="list-group-item d-flex justify-content-between align-items-center">
            <div>
              <strong>{note.title}</strong>
              <p>{note.message}</p>
            </div>
            <button onClick={() => handleDeleteNotification(note.id)} className="btn btn-danger btn-sm">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default NotificationManagement;
