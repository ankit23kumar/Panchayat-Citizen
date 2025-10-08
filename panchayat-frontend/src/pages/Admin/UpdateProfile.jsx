// src/pages/Admin/UpdateProfile.jsx

import React, { useState, useEffect } from 'react';
import { updateProfile } from '../../services/api';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../components/AuthContext'; // 1. Import useAuth

function UpdateProfile() {
  const { user, login } = useAuth(); // 2. Get user and the login (update) function
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    id: '',
    fullName: '',
    fathersName: '',
    address: '',
    // Email and username are typically not editable, so we don't include them in the form state
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // 3. Pre-fill the form with data from the AuthContext
  useEffect(() => {
    if (user) {
      setFormData({
        id: user.id,
        fullName: user.fullName || '',
        fathersName: user.fathersName || '',
        address: user.address || '',
      });
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // 4. Call the simplified API function
      const updatedUser = await updateProfile(formData, user.role);

      // 5. Update the global user state with the new data from the server
      login({ ...user, ...updatedUser });

      alert('Profile updated successfully!');
      navigate('/admin/profile');
    } catch (err) {
      setError('Failed to update profile. Please try again.');
      console.error('Error updating profile:', err);
    } finally {
      setIsLoading(false);
    }
  };
  
  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container mt-4 p-4 border rounded shadow-sm">
      <h2 className="mb-3">Update Admin Profile</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Full Name</label>
          <input type="text" className="form-control" name="fullName" value={formData.fullName} onChange={handleChange} />
        </div>
        <div className="mb-3">
          <label className="form-label">Father's Name</label>
          <input type="text" className="form-control" name="fathersName" value={formData.fathersName} onChange={handleChange} />
        </div>
        <div className="mb-3">
          <label className="form-label">Address</label>
          <input type="text" className="form-control" name="address" value={formData.address} onChange={handleChange} />
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

        <button type="submit" className="btn btn-success" disabled={isLoading}>
          {isLoading ? 'Saving...' : 'Save Changes'}
        </button>
        <button type="button" className="btn btn-secondary ms-2" onClick={() => navigate('/admin/profile')}>
          Cancel
        </button>
      </form>
    </div>
  );
}

export default UpdateProfile;