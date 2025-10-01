import React from 'react'; 
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';

function CitizenSidebar() {
  const { language } = useLanguage();
  const navigate = useNavigate();

  // Handle logout logic
  const handleLogout = () => {
    // Clear any authentication tokens or session data
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav className="bg-dark border-end vh-100 p-3">
      {/* Sidebar Header */}
      <h5 className="fw-bold text-primary text-center mb-4" style={{ width: '250px' }}>
        {language === 'en' ? 'Citizen-Panel' : 'नागरिक-पैनल'}
      </h5>
      
      {/* Sidebar Links */}
      <ul className="list-unstyled">
        <li className="mb-3">
          <Link to="/citizen/dashboard" className="nav-link text-light">
            {language === 'en' ? 'Dashboard' : 'डैशबोर्ड'}
          </Link>
        </li>
        <li className="mb-3">
          <Link to="/" className="nav-link text-light">
            {language === 'en' ? 'Home' : 'मुख्य पृष्ठ'}
          </Link>
        </li>
        <li className="mb-3">
          <Link to="/citizen/notifications" className="nav-link text-light">
            {language === 'en' ? 'Notifications' : 'सूचनाएँ'}
          </Link>
        </li>
        <li className="mb-3">
          <Link to="/citizen/services" className="nav-link text-light">
            {language === 'en' ? 'Services' : 'सेवाएँ'}
          </Link>
        </li>
        <li className="mb-3">
          <Link to="/citizen/documents" className="nav-link text-light">
            {language === 'en' ? 'Documents' : 'दस्तावेज़'}
          </Link>
        </li>
        {/* Logout Button */}
        <li className="mt-4">
          <button 
            className="btn btn-danger w-100" 
            onClick={handleLogout}
          >
            {language === 'en' ? 'Logout' : 'लॉगआउट'}
          </button>
        </li>
      </ul>
    </nav>
  );
}

export default CitizenSidebar;
