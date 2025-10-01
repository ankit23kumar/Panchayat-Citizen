import React from 'react';

import { Link } from 'react-router-dom';

function Dashboard() {
  return (
    <div className="d-flex">
      {/* <AdminSidebar /> */}
      <div className="container-fluid p-4">
        {/* <AdminHeader /> */}
        <h3>Welcome, Admin!</h3>
        <div className="row mt-4 ">
          <div className="col-md-3">
            <Link to="/admin/profile" className="card p-4 text-center text-info ">Profile</Link>
          </div>
          <div className="col-md-3">
            <Link to="/admin/services" className="card p-4 text-center text-info">Services</Link>
          </div>
          <div className="col-md-3">
            <Link to="/admin/documents" className="card p-4 text-center text-info">Documents</Link>
          </div>
          <div className="col-md-3">
            <Link to="/admin/citizen-log" className="card p-4 text-center text-info">Citizen Log</Link>
          </div>
          <div className="col-md-3">
            <Link to="/admin/notifications" className="card p-4 text-center text-info">Notification</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
