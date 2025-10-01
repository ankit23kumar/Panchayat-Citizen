import React from 'react'; 
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../components/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';

function AdminSidebar() {
  const { logout } = useAuth();
  const { language } = useLanguage();
  const navigate = useNavigate();

  // Handle logout logic
  const handleLogout = () => {
    logout(); // Call AuthContext's logout function
    localStorage.removeItem('token'); // Clear token from storage
    navigate('/login'); // Redirect to login page
  };

  return (
    <div className="d-flex flex-column bg-dark text-white p-3 vh-100" style={{ width: '250px' }}>
      {/* Sidebar Header */}
      <h5 className="fw-bold text-center mb-4">
        {language === 'en' ? 'Admin Panel' : 'प्रशासन पैनल'}
      </h5>
      
      {/* Sidebar Links */}
      <ul className="nav flex-column">
        <li className="nav-item">
          <Link to="/admin/dashboard" className="nav-link text-white">
            {language === 'en' ? 'Dashboard' : 'डैशबोर्ड'}
          </Link>
        </li>
        <li className="nav-item">
          <Link to="/admin/profile" className="nav-link text-white">
            {language === 'en' ? 'Profile' : 'प्रोफ़ाइल'}
          </Link>
        </li>
        <li className="nav-item">
          <Link to="/admin/services" className="nav-link text-white">
            {language === 'en' ? 'Services' : 'सेवाएँ'}
          </Link>
        </li>
        <li className="nav-item">
          <Link to="/admin/documents" className="nav-link text-white">
            {language === 'en' ? 'Documents' : 'दस्तावेज़'}
          </Link>
        </li>
        <li className="nav-item">
          <Link to="/admin/citizen-log" className="nav-link text-white">
            {language === 'en' ? 'Citizen Log' : 'नागरिक लॉग'}
          </Link>
        </li>
        {/* Logout Button */}
        <li className="nav-item mt-4">
          <button 
            className="btn btn-danger w-100" 
            onClick={handleLogout}
          >
            {language === 'en' ? 'Logout' : 'लॉगआउट'}
          </button>
        </li>
      </ul>
    </div>
  );
}

export default AdminSidebar;
