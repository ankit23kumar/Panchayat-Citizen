import React from 'react'; 
import Header from '../components/Header'; 
import Footer from '../components/Footer'; 

const AboutUs = () => {
  return (
    <>
      <Header/>
      <div className="container mt-5">
        <h2 className="mb-4">About Us</h2>
        
        <div className="row">
          {/* Text Section */}
          <div className="col-md-6">
            <h4>About Panchayat Citizen Portal</h4>
            <p>
              The Panchayat Citizen Portal is an initiative aimed at simplifying the communication between citizens and their local government. The platform provides various services including submitting service requests, accessing important notifications, and viewing public documents. With the goal of enhancing transparency and providing easy access to government services, this portal empowers citizens to take an active role in their community development.
            </p>
            <p>
              Our mission is to bridge the gap between the government and citizens, fostering efficient communication and timely response to public needs.
            </p>
          </div>
          
          {/* Image Section */}
          <div className="col-md-6">
            <img 
              src="pc-logo.png" 
              alt="Panchayat Portal" 
              className="img-fluid rounded" 
              style={{ border: '1px solid #ddd' }} 
            />
          </div>
        </div>
      </div>
      <Footer/>
    </>
  );
};

export default AboutUs;
