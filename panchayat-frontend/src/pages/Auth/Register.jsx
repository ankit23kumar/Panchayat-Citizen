import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { registerUser } from '../../services/api';
import AuthHeader from './AuthHeader'; // Add this import
import './Auth.css';

function Register() {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const [userData, setUserData] = useState({
    username: '',
    password: '',
    mobile: '',
    role: 'citizen',
  });
  const [error, setError] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserData({ ...userData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await registerUser(userData);
      if (userData.role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/citizen/dashboard');
      }
    } catch (err) {
      setError('Registration failed. Please try again.');
    }
  };

  return (
    <>
      <AuthHeader /> {/* Added AuthHeader here */}
      <div className="auth-container">
        <h2 className="text-center mb-4">
          {language === 'en' ? 'Register' : 'रजिस्टर'}
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">
              {language === 'en' ? 'Username' : 'उपयोगकर्ता नाम'}
            </label>
            <input
              type="text"
              className="form-control"
              name="username"
              value={userData.username}
              onChange={handleInputChange}
              placeholder={language === 'en' ? 'Enter username' : 'उपयोगकर्ता नाम दर्ज करें'}
            />
          </div>
          <div className="mb-3">
            <label className="form-label">
              {language === 'en' ? 'Password' : 'पासवर्ड'}
            </label>
            <input
              type="password"
              className="form-control"
              name="password"
              value={userData.password}
              onChange={handleInputChange}
              placeholder={language === 'en' ? 'Enter password' : 'पासवर्ड दर्ज करें'}
            />
          </div>
          <div className="mb-3">
            <label className="form-label">
              {language === 'en' ? 'Mobile' : 'मोबाइल'}
            </label>
            <input
              type="text"
              className="form-control"
              name="mobile"
              value={userData.mobile}
              onChange={handleInputChange}
              placeholder={language === 'en' ? 'Enter mobile number' : 'मोबाइल नंबर दर्ज करें'}
            />
          </div>
          <div className="mb-3">
            <label className="form-label">
              {language === 'en' ? 'Role' : 'भूमिका'}
            </label>
            <select
              className="form-select"
              name="role"
              value={userData.role}
              onChange={handleInputChange}
            >
              <option value="citizen">{language === 'en' ? 'Citizen' : 'नागरिक'}</option>
              <option value="admin">{language === 'en' ? 'Admin' : 'व्यवस्थापक'}</option>
            </select>
          </div>
          {error && <p className="text-danger">{error}</p>}
          <div className="d-flex justify-content-between">
            <button type="submit" className="btn btn-primary w-45">
              {language === 'en' ? 'Register' : 'रजिस्टर'}
            </button>
            <button type="reset" className="btn btn-secondary w-45">
              {language === 'en' ? 'Reset' : 'रीसेट'}
            </button>
          </div>
          <div className="text-center mt-3">
            {language === 'en' ? 'Already have an account?' : 'पहले से खाता है?'}{' '}
            <Link to="/login">
              {language === 'en' ? 'Login here' : 'यहां लॉगिन करें'}
            </Link>
          </div>
        </form>
      </div>
    </>
  );
}

export default Register;
