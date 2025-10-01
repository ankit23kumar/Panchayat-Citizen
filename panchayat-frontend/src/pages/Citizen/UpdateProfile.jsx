import React, { useState, useEffect } from 'react';
import { getProfile, updateProfile } from '../../services/api';
import { useNavigate } from 'react-router-dom';

function UpdateProfile() {
  const [updatedData, setUpdatedData] = useState({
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
        setUpdatedData({
          fullName: data.fullName,
          fatherName: data.fatherName,
          email: data.email,
          address: data.address,
        });
      } catch (error) {
        console.error('Error fetching profile data:', error);
      }
    };

    fetchProfile();
  }, [username, password, role]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUpdatedData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      const success = await updateProfile(updatedData, username, password, role);
      if (success) {
        alert('Profile updated successfully!');
        navigate('/citizen/profile');
      } else {
        alert('Failed to update profile!');
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Error updating profile!');
    }
  };

  return (
    <div className="container mt-4 p-4 border rounded">
      <h2 className="mb-3">Update Profile</h2>
      <form onSubmit={handleUpdateProfile}>
        <div className="mb-3">
          <label>Full Name</label>
          <input
            type="text"
            className="form-control"
            name="fullName"
            value={updatedData.fullName}
            onChange={handleChange}
            placeholder="Enter full name"
          />
        </div>
        <div className="mb-3">
          <label>Father's Name</label>
          <input
            type="text"
            className="form-control"
            name="fatherName"
            value={updatedData.fatherName}
            onChange={handleChange}
            placeholder="Enter father's name"
          />
        </div>
        <div className="mb-3">
          <label>Email</label>
          <input
            type="email"
            className="form-control"
            name="email"
            value={updatedData.email}
            onChange={handleChange}
            placeholder="Enter email"
          />
        </div>
        <div className="mb-3">
          <label>Address</label>
          <input
            type="text"
            className="form-control"
            name="address"
            value={updatedData.address}
            onChange={handleChange}
            placeholder="Enter address"
          />
        </div>
        <button type="submit" className="btn btn-success">Save Changes</button>
        <button 
          type="button"
          className="btn btn-secondary ms-2"
          onClick={() => navigate('/citizen/profile')}
        >
          Cancel
        </button>
      </form>
    </div>
  );
}

export default UpdateProfile;
