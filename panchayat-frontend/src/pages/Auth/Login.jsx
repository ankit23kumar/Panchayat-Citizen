import React, { useState } from 'react'; 
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { loginUser } from '../../services/api'; 
import AuthHeader from './AuthHeader';
import './Auth.css';

function Login() {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const [userData, setUserData] = useState({
    username: '',
    password: '',
    role: 'citizen',
    rememberMe: false, // Include rememberMe here
  });
  const [error, setError] = useState(null);

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === "rememberMe") {
      setUserData({
        ...userData,
        rememberMe: checked,  // Update rememberMe here
      });
    } else {
      setUserData({
        ...userData,
        [name]: value,
      });
    }
  };

  // Reset error message when user starts typing
  const handleInputFocus = () => {
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!userData.username || !userData.password) {
      setError('Username and Password are required');
      return;
    }

    try {
      const loginData = await loginUser({ ...userData, rememberMe: userData.rememberMe });
      localStorage.setItem('token', loginData.token);
      localStorage.setItem('role', userData.role);
      if (userData.role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/citizen/dashboard');
      }
    } catch (err) {
      setError('Login failed. Please check your credentials.');
    }
  };

  return (
    <>
      <AuthHeader />
      <div className="auth-container">
        <h2 className="text-center mb-4">
          {language === 'en' ? 'Login' : 'लॉगिन'}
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
              onFocus={handleInputFocus} // Reset error on focus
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
              onFocus={handleInputFocus} // Reset error on focus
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
              value={userData.role}
              onChange={handleInputChange}
            >
              <option value="citizen">{language === 'en' ? 'Citizen' : 'नागरिक'}</option>
              <option value="admin">{language === 'en' ? 'Admin' : 'व्यवस्थापक'}</option>
            </select>
          </div>
          <div className="mb-3">
            <label>
              <input
                type="checkbox"
                name="rememberMe"
                checked={userData.rememberMe}
                onChange={handleInputChange}
              />{' '}
              {language === 'en' ? 'Remember me on this Computer' : 'इस कंप्यूटर पर मुझे याद रखें'}
            </label>
          </div>
          {error && <p className="text-danger">{error}</p>}
          <button type="submit" className="btn btn-primary w-100">
            {language === 'en' ? 'Login' : 'लॉगिन'}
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
