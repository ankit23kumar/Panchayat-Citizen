import React, { useState, useEffect } from 'react';
import { getProfile } from '../../services/api';
import { useNavigate } from 'react-router-dom';

function Profile() {
  const [userData, setUserData] = useState({
    fullName: '',
    fatherName: '',
    email: '',
    address: '',
  });

  const username = 'username'; // Replace with dynamic logic
  const password = 'password'; // Replace with dynamic logic
  const role = 'citizen';

  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await getProfile(username, password, role);
        setUserData(data);
      } catch (error) {
        console.error('Error fetching profile data:', error);
      }
    };

    fetchProfile();
  }, [username, password, role]);

  return (
    <div className="container mt-4 p-4 border rounded">
      <h2 className="mb-3">Citizen Profile</h2>
      <p><strong>Full Name:</strong> {userData.fullName}</p>
      <p><strong>Father's Name:</strong> {userData.fatherName}</p>
      <p><strong>Email:</strong> {userData.email}</p>
      <p><strong>Address:</strong> {userData.address}</p>
      <button 
        className="btn btn-primary mt-3"
        onClick={() => navigate('/citizen/update-profile')}
      >
        Update Profile
      </button>
    </div>
  );
}

export default Profile;
