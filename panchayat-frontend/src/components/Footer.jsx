import React from 'react';

function Footer() {
  return (
    // <footer className="footer bg-light text-center py-3">
    //   <p>© 2024 Panchayat Citizen. All Rights Reserved.</p>
    // </footer>
    <footer className="d-flex bg-light flex-wrap justify-content-between align-items-center py-3 my-4 border-top">
      <div className="col-md-4 d-flex align-items-center">
        <a href="/" className="mb-3 me-2 mb-md-0 text-body-secondary text-decoration-none lh-1">
          <img src="pc-logo.png" alt="footerlogo" className="bi" width = "30" length ="24" />
        </a>
        <span className="mb-3 mb-md-0 text-body-secondary">© 2024 Panchayat Citizen. All Rights Reserved.</span>
      </div>

      <ul className="nav col-md-4 justify-content-end list-unstyled d-flex">
        <li className="ms-4"><a className="text-black" href="#"><i className="bi bi-twitter-x" width = "30" length="24"></i></a></li>
        <li className="ms-4"><a className="text-black" href="#"><i className="bi bi-instagram" width = "30" length="24"></i></a></li>
        <li className="ms-4"><a className="text-black" href="#"><i className="bi bi-facebook" width = "30" length="24"></i></a></li>
      </ul>
    </footer>
  );
}

export default Footer;
