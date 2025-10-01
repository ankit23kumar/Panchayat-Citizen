import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Link } from 'react-router-dom';

function AuthHeader() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <div className="container-fluid">
        {/* Logo or Brand */}
        <Link to="/" className="navbar-brand">
          {language === 'en' ? 'Panchayat Portal' : 'पंचायत पोर्टल'}
        </Link>
        <Link className="nav-link" to="/">Home</Link>
        {/* Language Switch Button */}
        <button
          className="btn btn-outline-light"
          onClick={toggleLanguage}
        >
          {language === 'en' ? 'Switch to Hindi' : 'स्विच टू अंग्रेज़ी'}
        </button>
      </div>
    </nav>
  );
}

export default AuthHeader;
