import React from 'react'; 
import Header from '../components/Header';
import Carousel from '../components/Carousel';
import Notifications from '../components/Notifications';
import ImportantLinks from '../components/ImportantLinks';
import Footer from '../components/Footer';
import { useLanguage } from '../contexts/LanguageContext';

function Home() {
  const { language } = useLanguage();

  return (
    <>
      {/* Header Section */}
      <Header /> 

      {/* Main Content Section */}
      <div className="container-fluid mt-4">
        {/* Title Section with Dynamic Language */}
        <h1 className="text-center mb-4">
          {language === 'en' ? 'Welcome to the Panchayat Citizen' : 'पंचायत  में आपका स्वागत है'}
        </h1>
        
        {/* Carousel Section */}
        <section className="mb-5">
          <div className="row">
            <div className="col-12 p-0">
              <Carousel />
            </div>
          </div>
        </section>

        {/* Notifications and Important Links Section */}
        <section className="mb-5">
          <div className="row gx-4">
            {/* Notifications Section */}
            <div className="col-md-6 p-3 border rounded" style={{ boxSizing: 'border-box' }}>
              <h5 className="text-center mb-3">
                {language === 'en' ? 'Notifications' : 'सूचनाएँ'}
              </h5>
              <Notifications />
            </div>

            {/* Important Links Section */}
            <div className="col-md-6 p-3 border rounded" style={{ boxSizing: 'border-box' }}>
              <h5 className="text-center mb-3">
                {language === 'en' ? 'Important Links' : 'महत्वपूर्ण लिंक'}
              </h5>
              <ImportantLinks />
            </div>
          </div>
        </section>
      </div>

      {/* Footer Section */}
      <Footer /> 
    </>
  );
}

export default Home;
