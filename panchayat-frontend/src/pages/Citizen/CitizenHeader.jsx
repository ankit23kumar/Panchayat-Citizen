// src/pages/Citizen/CitizenHeader.jsx

import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';

function CitizenHeader() {
  const { language } = useLanguage();

  return (
    <header className="bg-primary text-white py-3 text-center">
      <h1>
        {language === 'en' ? 'Citizen Dashboard' : 'नागरिक डैशबोर्ड'}
      </h1>
    </header>
  );
}

export default CitizenHeader;
