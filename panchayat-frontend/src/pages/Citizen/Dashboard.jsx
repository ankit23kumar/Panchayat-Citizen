// src/pages/Citizen/Dashboard.jsx

import React from 'react';
import CitizenHeader from './CitizenHeader';
import CitizenSidebar from './CitizenSidebar';
import { useLanguage } from '../../contexts/LanguageContext';
import { Link } from 'react-router-dom';

function Dashboard() {
  const { language } = useLanguage();

  return (
    <div className="d-flex">
      {/* Sidebar */}
      {/* <CitizenSidebar /> */}

      {/* Main Content */}
      <div className="container-fluid p-4">
        {/* <CitizenHeader /> */}
        <h2>{language === 'en' ? 'Welcome to the Citizen Dashboard' : 'नागरिक डैशबोर्ड में आपका स्वागत है'}</h2>
        
        {/* Gutter Cards */}
        <div className="row mt-4">
          <div className="col-md-3">
            <Link to="/citizen/profile" className="text-decoration-none">
              <div className="card text-center text-info p-4">
                <h5>{language === 'en' ? 'Profile' : 'प्रोफ़ाइल'}</h5>
              </div>
            </Link>
          </div>
          <div className="col-md-3">
            <Link to="/citizen/services" className="text-decoration-none">
              <div className="card text-center text-info p-4">
                <h5>{language === 'en' ? 'Services' : 'सेवाएँ'}</h5>
              </div>
            </Link>
          </div>
          <div className="col-md-3">
            <Link to="/citizen/documents" className="text-decoration-none">
              <div className="card text-center text-info p-4">
                
                <h5>{language === 'en' ? 'Documents' : 'दस्तावेज़'}</h5>
                
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
