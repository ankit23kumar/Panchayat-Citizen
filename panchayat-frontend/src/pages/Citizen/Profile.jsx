// src/pages/Citizen/Profile.jsx

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../components/AuthContext'; // 1. Import useAuth

function Profile() {
  const { user } = useAuth(); // 2. Get the logged-in user from context
  const navigate = useNavigate();

  // Show a loading message if the user object isn't available yet
  if (!user) {
    return <div>Loading profile...</div>;
  }

  // Display the profile data from the context
  return (
    <div className="container mt-5">
        <div className="card shadow-sm">
            <div className="card-header bg-primary text-white">
                <h2 className="card-title h4 mb-0">My Profile</h2>
            </div>
            <div className="card-body">
                <p><strong>Username:</strong> {user.username}</p>
                <p><strong>Full Name:</strong> {user.fullName || 'Not set'}</p>
                <p><strong>Father's Name:</strong> {user.fathersName || 'Not set'}</p>
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Mobile Number:</strong> {user.mobileNumber || 'Not set'}</p>
                <p><strong>Address:</strong> {user.address || 'Not set'}</p>
                <hr />
                <button 
                    className="btn btn-primary"
                    onClick={() => navigate('/citizen/update-profile')}
                >
                    Update Profile
                </button>
            </div>
        </div>
    </div>
  );
}

export default Profile;