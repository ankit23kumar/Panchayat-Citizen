import React from 'react'; 
import Header from '../components/Header'; 
import Footer from '../components/Footer'; 

const Services = () => {
  // Sample list of government services
  const services = [
    {
      id: 1,
      title: "Community Health Services",
      description: "Access healthcare services including doctor visits, vaccination, and health camps.",
    },
    {
      id: 2,
      title: "Education Support",
      description: "Information and support for schools, scholarships, and educational programs.",
    },
    {
      id: 3,
      title: "Public Infrastructure",
      description: "Details on public infrastructure projects including road maintenance, water supply, and sanitation.",
    },
    {
      id: 4,
      title: "Agriculture Support",
      description: "Services for farmers, including crop insurance, subsidies, and training programs.",
    },
    {
      id: 5,
      title: "Social Welfare Schemes",
      description: "Information on government schemes for elderly, disabled, and underprivileged individuals.",
    },
  ];

  return (
    <>
      <Header/>
      <div className="container mt-5">
        <h2 className="mb-4">Government Services</h2>
        <div className="row">
          {services.map((service) => (
            <div className="col-md-4 mb-4" key={service.id}>
              <div className="card" style={{ border: '1px solid #ddd', borderRadius: '8px' }}>
                <div className="card-body">
                  <h5 className="card-title">{service.title}</h5>
                  <p className="card-text">{service.description}</p>
                  <a href="#" className="btn btn-primary">Learn More</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer/>
    </>
  );
};

export default Services;
