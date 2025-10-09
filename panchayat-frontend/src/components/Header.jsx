// src/components/Header.jsx

import React, { useState } from 'react'; 
import { Link, useNavigate } from 'react-router-dom'; // 1. Import useNavigate
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from './AuthContext'; // 2. Import useAuth
import './Header.css';

function Header() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { language, toggleLanguage } = useLanguage();
  const { user, logout } = useAuth(); // 3. Get the user and logout function
  const navigate = useNavigate();

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const handleLogout = async () => {
    await logout();
    navigate('/'); // Redirect to home page after logout
  };
  
  // 4. Helper to determine the correct dashboard path
  const getDashboardPath = () => {
    if (!user) return '/';
    return user.role === 'ADMIN' ? '/admin/dashboard' : '/citizen/dashboard';
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">
            <img src="/src/assets/pc-logo.png" alt="Logo" width="40" className="me-2" />
            Panchayat Citizen
          </Link>

          <button className="navbar-toggler" type="button" onClick={toggleSidebar}>☰</button>

          <div className="collapse navbar-collapse">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/about">About</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/services">Services</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/contact-us">Contact Us</Link></li>
            </ul>
          </div>

          {/* 5. DYNAMIC ACTION BUTTONS */}
          <div className="d-none d-lg-flex align-items-center">
            {user ? (
              <>
                <span className="navbar-text me-3">Welcome, {user.username}!</span>
                <Link to={getDashboardPath()} className="btn btn-info mx-1">Dashboard</Link>
                <button className="btn btn-outline-light mx-1" onClick={handleLogout}>Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-outline-light mx-1">Login</Link>
                <Link to="/register" className="btn btn-success mx-1">Register</Link>
              </>
            )}
            <button className="btn btn-secondary mx-1" onClick={toggleLanguage}>
              {language === 'en' ? 'EN' : 'HI'}
            </button>
          </div>
        </div>
      </nav>

      {/* 6. DYNAMIC SIDEBAR */}
      <div className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <button onClick={toggleSidebar} className="close-btn">×</button>
        <ul>
          <li><Link to="/" onClick={toggleSidebar}>Home</Link></li>
          {/* ... other links ... */}
          <hr className="text-white"/>
          {user ? (
            <>
              <li><Link to={getDashboardPath()} onClick={toggleSidebar}>Dashboard</Link></li>
              <li><button className="btn btn-danger w-100 mt-2" onClick={handleLogout}>Logout</button></li>
            </>
          ) : (
            <>
              <li><Link to="/login" onClick={toggleSidebar} className="btn btn-primary w-100 mt-3">Login</Link></li>
              <li><Link to="/register" onClick={toggleSidebar} className="btn btn-success w-100 mt-2">Register</Link></li>
            </>
          )}
          <li>
            <button className="btn btn-secondary w-100 mt-2" onClick={toggleLanguage}>
              {language === 'en' ? 'EN' : 'HI'}
            </button>
          </li>
        </ul>
      </div>
    </>
  );
}

export default Header;