// src/pages/Home.jsx

import React from 'react'; 
import Header from '../components/Header';
import Carousel from '../components/Carousel';
import Notifications from '../components/Notifications';
import ImportantLinks from '../components/ImportantLinks';
import Footer from '../components/Footer';
import { useLanguage } from '../contexts/LanguageContext';
import { Container, Row, Col, Card } from 'react-bootstrap'; // 1. Import Bootstrap components
import { Link } from 'react-router-dom';

function Home() {
  const { language } = useLanguage();

  return (
    <>
      <Header /> 
      
      {/* --- HERO SECTION --- */}
      <div className="position-relative">
        <Carousel />
        <div className="position-absolute top-50 start-50 translate-middle text-center text-white bg-dark bg-opacity-50 p-4 rounded">
          <h1 className="display-4 fw-bold">
            {language === 'en' ? 'Panchayat Citizen Portal' : 'पंचायत नागरिक पोर्टल'}
          </h1>
          <p className="lead">
            {language === 'en' ? 'Your one-stop solution for all gram panchayat services.' : 'सभी ग्राम पंचायत सेवाओं के लिए आपका वन-स्टॉप समाधान।'}
          </p>
        </div>
      </div>

      <Container className="my-5">
        {/* --- FEATURES / SERVICES SECTION --- */}
        <section className="text-center mb-5">
          <h2 className="mb-4">{language === 'en' ? 'Our Services' : 'हमारी सेवाएँ'}</h2>
          <Row>
            <Col md={4} className="mb-4">
              <Card className="h-100 shadow-sm">
                <Card.Body>
                  <div className="fs-1 mb-3 text-primary">📄</div>
                  <Card.Title>Document Services</Card.Title>
                  <Card.Text>Apply for and manage important documents like birth certificates and property records.</Card.Text>
                  <Link to="/services" className="btn btn-primary">Learn More</Link>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-4">
              <Card className="h-100 shadow-sm">
                <Card.Body>
                  <div className="fs-1 mb-3 text-success">📢</div>
                  <Card.Title>File a Grievance</Card.Title>
                  <Card.Text>Submit complaints or service requests directly to the panchayat office.</Card.Text>
                  <Link to="/services" className="btn btn-success">Submit Now</Link>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-4">
              <Card className="h-100 shadow-sm">
                <Card.Body>
                  <div className="fs-1 mb-3 text-info">🔔</div>
                  <Card.Title>Stay Informed</Card.Title>
                  <Card.Text>Receive important notifications and updates directly from your local government.</Card.Text>
                  <Link to="#notifications" className="btn btn-info">View Updates</Link>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </section>

        {/* --- NOTIFICATIONS & LINKS SECTION --- */}
        <section id="notifications" className="mb-5">
          <Row>
            <Col md={6} className="mb-4">
              <Notifications />
            </Col>
            <Col md={6}>
              <ImportantLinks />
            </Col>
          </Row>
        </section>
      </Container>
      
      <Footer /> 
    </>
  );
}

export default Home;