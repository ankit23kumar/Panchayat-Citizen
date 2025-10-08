import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { registerUser } from '../../services/api';
import AuthHeader from './AuthHeader';
import './Auth.css';

function Register() {
  const { language } = useLanguage();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    mobileNumber: '', // Matched to backend 'mobileNumber' field
    password: '',
    confirmPassword: '',
    role: 'citizen',
  });

  const [errors, setErrors] = useState({});
  const [apiResponse, setApiResponse] = useState({ status: '', message: '' });
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.username) newErrors.username = 'Username is required';
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is not valid';
    }
    if (!formData.mobileNumber) {
        newErrors.mobileNumber = 'Mobile number is required';
    } else if (!/^\d+$/.test(formData.mobileNumber)) {
        newErrors.mobileNumber = 'Mobile number must contain only digits';
    }
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiResponse({ status: '', message: '' });

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    try {
      // Prepare data for the backend, removing the confirmPassword field
      const { confirmPassword, ...userData } = formData;
      await registerUser(userData);

      setApiResponse({ status: 'success', message: 'Registration successful! Redirecting to login...' });
      
      setTimeout(() => {
        navigate('/login');
      }, 2000); // Wait 2 seconds before redirecting

    } catch (err) {
      const errorMessage = err.response?.data || 'Registration failed. Please try again.';
      setApiResponse({ status: 'error', message: errorMessage });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <AuthHeader />
      <div className="auth-container">
        <h2 className="text-center mb-4">
          {language === 'en' ? 'Register' : 'रजिस्टर'}
        </h2>
        <form onSubmit={handleSubmit} noValidate>
          {/* Username */}
          <div className="mb-3">
            <label className="form-label">{language === 'en' ? 'Username' : 'उपयोगकर्ता नाम'}</label>
            <input type="text" className={`form-control ${errors.username && 'is-invalid'}`} name="username" value={formData.username} onChange={handleInputChange} />
            {errors.username && <div className="invalid-feedback">{errors.username}</div>}
          </div>

          {/* Email */}
          <div className="mb-3">
            <label className="form-label">{language === 'en' ? 'Email' : 'ईमेल'}</label>
            <input type="email" className={`form-control ${errors.email && 'is-invalid'}`} name="email" value={formData.email} onChange={handleInputChange} />
            {errors.email && <div className="invalid-feedback">{errors.email}</div>}
          </div>

          {/* Mobile Number */}
          <div className="mb-3">
            <label className="form-label">{language === 'en' ? 'Mobile Number' : 'मोबाइल नंबर'}</label>
            <input type="tel" className={`form-control ${errors.mobileNumber && 'is-invalid'}`} name="mobileNumber" value={formData.mobileNumber} onChange={handleInputChange} />
            {errors.mobileNumber && <div className="invalid-feedback">{errors.mobileNumber}</div>}
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label">{language === 'en' ? 'Password' : 'पासवर्ड'}</label>
            <input type="password" className={`form-control ${errors.password && 'is-invalid'}`} name="password" value={formData.password} onChange={handleInputChange} />
            {errors.password && <div className="invalid-feedback">{errors.password}</div>}
          </div>

          {/* Confirm Password */}
          <div className="mb-3">
            <label className="form-label">{language === 'en' ? 'Confirm Password' : 'पासवर्ड की पुष्टि करें'}</label>
            <input type="password" className={`form-control ${errors.confirmPassword && 'is-invalid'}`} name="confirmPassword" value={formData.confirmPassword} onChange={handleInputChange} />
            {errors.confirmPassword && <div className="invalid-feedback">{errors.confirmPassword}</div>}
          </div>

          {/* Role (assuming citizen-only registration for this form) */}
          <input type="hidden" name="role" value="citizen" />

          {/* API Response Messages */}
          {apiResponse.message && (
            <div className={`alert ${apiResponse.status === 'success' ? 'alert-success' : 'alert-danger'}`}>
              {apiResponse.message}
            </div>
          )}

          {/* Submit Button */}
          <div className="d-grid">
            <button type="submit" className="btn btn-primary" disabled={isLoading}>
              {isLoading ? (language === 'en' ? 'Registering...' : 'पंजीकरण हो रहा है...') : (language === 'en' ? 'Register' : 'रजिस्टर')}
            </button>
          </div>

          <div className="text-center mt-3">
            {language === 'en' ? 'Already have an account?' : 'पहले से खाता है?'}{' '}
            <Link to="/login">{language === 'en' ? 'Login here' : 'यहां लॉगिन करें'}</Link>
          </div>
        </form>
      </div>
    </>
  );
}

export default Register;