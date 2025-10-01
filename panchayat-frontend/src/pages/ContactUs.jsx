import React from 'react'; 
import Header from '../components/Header'; 
import Footer from '../components/Footer'; 

const ContactUs = () => { 
  return ( 
    <> 
      <Header/> 
      <div className="container mt-5">
        <h2 className="mb-4">Contact Us</h2>
        <p>If you have any questions, feel free to reach out to us using the following contact details:</p>
        
        {/* Contact Information Section */}
        <div className="contact-info mb-4" style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '5px', boxSizing: 'border-box' }}>
          <div className="mb-3">
            <h4>Email:</h4>
            <p><a href="mailto:support@panchayat.com">support@panchayat.com</a></p>
          </div>
          
          <div className="mb-3">
            <h4>Phone:</h4>
            <p><a href="tel:+1234567890">+1 (234) 567-890</a></p>
          </div>
          
          <div className="mb-3">
            <h4>Address:</h4>
            <p>Panchayat Service Office, <br /> 1234 Main Street, <br /> City, State, ZIP</p>
          </div>
        </div>
        
        {/* Message Form Section
        <div className="message-form mt-4" style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '5px', boxSizing: 'border-box' }}>
          <h4>Send us a message:</h4>
          <form>
            <div className="mb-3">
              <label htmlFor="name" className="form-label">Your Name:</label>
              <input type="text" className="form-control" id="name" required />
            </div>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">Your Email:</label>
              <input type="email" className="form-control" id="email" required />
            </div>
            <div className="mb-3">
              <label htmlFor="message" className="form-label">Your Message:</label>
              <textarea className="form-control" id="message" rows="4" required></textarea>
            </div>
            <button type="submit" className="btn btn-primary">Send Message</button>
          </form>
        </div> */}
      </div>
      <Footer/>
    </> 
  ); 
};

export default ContactUs;
