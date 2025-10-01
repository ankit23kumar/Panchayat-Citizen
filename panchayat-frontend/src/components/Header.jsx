import React, { useState } from 'react'; 
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import './Header.css';

function Header() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { language, toggleLanguage } = useLanguage();

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid">
          {/* Brand */}
          <a className="navbar-brand" href="#">
            <img src="/src/assets/pc-logo.png" alt="Logo" width="50" className="me-2" />
            Panchayat Citizen
          </a>

          {/* Mobile Toggle Button */}
          <button 
            className="navbar-toggler d-lg-none" 
            type="button" 
            onClick={toggleSidebar}
          >
            ☰
          </button>

          {/* Navbar Links (Desktop Only) */}
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/about">About</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/services">Services</Link></li>
              {/* <li className="nav-item"><Link className="nav-link" to="/citizen-detail">Citizen Detail</Link></li> */}
              <li className="nav-item"><Link className="nav-link" to="/contact-us">Contact Us</Link></li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="d-none d-lg-flex align-items-center">
            <Link to="/login">
              <button className="btn btn-outline-primary mx-1">Login</button>
            </Link>
            <Link to="/register">
              <button className="btn btn-outline-success mx-1">Register</button>
            </Link>
            <button className="btn btn-outline-secondary mx-1" onClick={toggleLanguage}>
              {language === 'en' ? 'EN' : 'HI'}
            </button>
          </div>
        </div>
      </nav>

      {/* Sidebar for Mobile */}
      <div className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <button onClick={toggleSidebar} className="close-btn">×</button>
        <ul>
          <li><Link to="/" onClick={toggleSidebar}>Home</Link></li>
          <li><Link to="/about" onClick={toggleSidebar}>About</Link></li>
          <li><Link to="/services" onClick={toggleSidebar}>Services</Link></li>
          {/* <li><Link to="/citizen-detail" onClick={toggleSidebar}>Citizen Detail</Link></li> */}
          <li><Link to="/contact-us" onClick={toggleSidebar}>Contact Us</Link></li>
          <li>
            <Link to="/login">
              <button className="btn btn-outline-primary w-100 mt-3" onClick={toggleSidebar}>Login</button>
            </Link>
          </li>
          <li>
            <Link to="/register">
              <button className="btn btn-outline-success w-100 mt-2" onClick={toggleSidebar}>Register</button>
            </Link>
          </li>
          <li>
            <button className="btn btn-outline-secondary w-100 mt-2" onClick={toggleLanguage}>
              {language === 'en' ? 'EN' : 'HI'}
            </button>
          </li>
        </ul>
      </div>
    </>
  );
}

export default Header;
