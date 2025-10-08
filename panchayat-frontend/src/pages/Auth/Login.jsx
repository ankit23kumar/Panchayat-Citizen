// src/pages/Auth/Login.jsx

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { useAuth } from '../../components/AuthContext';
import { loginUser, getProfile } from '../../services/api';
import AuthHeader from './AuthHeader';
import './Auth.css';

function Login() {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const { login ,logout} = useAuth();

  const [credentials, setCredentials] = useState({
    username: '',
    password: '',
    role: 'citizen',
  });
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCredentials({ ...credentials, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    if (!credentials.username || !credentials.password) {
      setError('Username and Password are required');
      setIsLoading(false);
      return;
    }

    try {
      await logout();
      console.log('Step 1: Attempting login...');
      await loginUser(credentials);
      console.log('Step 1: Login API call successful.');

      console.log('Step 2: Fetching user profile...');
      const profileData = await getProfile(credentials.role);
      
      // ===== NEW DEBUGGING LINE =====
      console.log('Step 2: Profile data received:', profileData);
      // ==============================

      // Check if profileData is valid before proceeding
      if (!profileData || typeof profileData !== 'object') {
        throw new Error('Received invalid profile data from server.');
      }
      
      console.log('Step 3: Saving user to context...');
      const userToSave = {
        ...profileData,
        username: credentials.username,
        password: credentials.password,
        // role: credentials.role,
      };
      
      login(userToSave);
      console.log('Step 3: User saved successfully.');

      console.log('Step 4: Redirecting to dashboard...');
      if (credentials.role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/citizen/dashboard');
      }
    } catch (err) {
      // ===== NEW DEBUGGING LINES =====
      console.error('An error occurred during the login process:', err);
      setError('Login failed. Please check the console for more details.');
      // ===============================
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <AuthHeader />
      <div className="auth-container">
        <h2 className="text-center mb-4">
          {language === 'en' ? 'Login' : 'लॉगिन'}
        </h2>
        {/* The rest of your form JSX remains the same */}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">
              {language === 'en' ? 'Username' : 'उपयोगकर्ता नाम'}
            </label>
            <input
              type="text"
              className="form-control"
              name="username"
              value={credentials.username}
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
              value={credentials.password}
              onChange={handleInputChange}
              placeholder={language === 'en' ? 'Enter password' : 'पासवर्ड दर्ज करें'}
            />
          </div>
          <div className="mb-3">
            <label className="form-label">
              {language === 'en' ? 'Role' : 'भूमिका'}
            </label>
            <select
              className="form-select"
              name="role"
              value={credentials.role}
              onChange={handleInputChange}
            >
              <option value="citizen">{language === 'en' ? 'Citizen' : 'नागरिक'}</option>
              <option value="admin">{language === 'en' ? 'Admin' : 'व्यवस्थापक'}</option>
            </select>
          </div>
          {error && <p className="text-danger">{error}</p>}
          <button type="submit" className="btn btn-primary w-100" disabled={isLoading}>
            {isLoading ? 'Logging in...' : (language === 'en' ? 'Login' : 'लॉगिन')}
          </button>
          <div className="text-center mt-3">
            {language === 'en' ? "Don't have an account?" : 'कोई खाता नहीं है?'}{' '}
            <Link to="/register">
              {language === 'en' ? 'Register here' : 'यहां रजिस्टर करें'}
            </Link>
          </div>
        </form>
      </div>
    </>
  );
}

export default Login;