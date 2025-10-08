// src/App.jsx

import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Public Routes
import Home from './pages/Home';
import ContactUs from './pages/ContactUs';
import About from './pages/About';
import Services from './pages/Services';
import Register from './pages/Auth/Register';
import Login from './pages/Auth/Login';

// Admin Routes
import AdminDashboard from './pages/Admin/Dashboard';
import AdminProfile from './pages/Admin/Profile';
import UpdateProfile from './pages/Admin/UpdateProfile';
import AdminServices from './pages/Admin/Services';
import AdminDocuments from './pages/Admin/Documents';
import CitizenLog from './pages/Admin/CitizenLog';
import AdminHeader from './pages/Admin/AdminHeader';
import AdminSidebar from './pages/Admin/AdminSidebar';
import NotificationManagement from './pages/Admin/NotificationManagement';

// Citizen Routes
import CitizenDashboard from './pages/Citizen/Dashboard';
import CitizenProfile from './pages/Citizen/Profile';
import CitizenUpdateProfile from './pages/Citizen/UpdateProfile';
import CitizenServices from './pages/Citizen/Services';
import CitizenDocuments from './pages/Citizen/Documents';
import UploadDocuments from './pages/Citizen/UploadDocument';
import CitizenHeader from './pages/Citizen/CitizenHeader';
import CitizenSidebar from './pages/Citizen/CitizenSidebar';

// Context & Protected Route
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './components/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';

// Layout Wrapper
const Layout = ({ Sidebar, Header, Component }) => (
  <div className="d-flex">
    <Sidebar />
    <div className="w-100">
      <Header />
      <Component />
    </div>
  </div>
);

function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <Router>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/contact-us" element={<ContactUs />} />
            <Route path="about" element={<About/>}/>
            <Route path="services" element={<Services/>}/>

            {/* Protected Admin Routes - UPDATED */}
            <Route element={<ProtectedRoute requiredRole="ADMIN" />}>
              <Route path="/admin/dashboard" element={<Layout Sidebar={AdminSidebar} Header={AdminHeader} Component={AdminDashboard} />} />
              <Route path="/admin/profile" element={<Layout Sidebar={AdminSidebar} Header={AdminHeader} Component={AdminProfile} />} />
              <Route path="/admin/services" element={<Layout Sidebar={AdminSidebar} Header={AdminHeader} Component={AdminServices} />} />
              <Route path="/admin/documents" element={<Layout Sidebar={AdminSidebar} Header={AdminHeader} Component={AdminDocuments} />} />
              <Route path="/admin/citizen-log" element={<Layout Sidebar={AdminSidebar} Header={AdminHeader} Component={CitizenLog} />} />
              <Route path="/admin/notifications" element={<Layout Sidebar={AdminSidebar} Header={AdminHeader} Component={NotificationManagement} />} />
              <Route path="/admin/update-profile" element={<Layout Sidebar={AdminSidebar} Header={AdminHeader} Component={UpdateProfile} />} />
            </Route>

            {/* Protected Citizen Routes - UPDATED */}
            <Route element={<ProtectedRoute requiredRole="CITIZEN" />}>
              <Route path="/citizen/dashboard" element={<Layout Sidebar={CitizenSidebar} Header={CitizenHeader} Component={CitizenDashboard} />} />
              <Route path="/citizen/profile" element={<Layout Sidebar={CitizenSidebar} Header={CitizenHeader} Component={CitizenProfile} />} />
              <Route path="/citizen/services" element={<Layout Sidebar={CitizenSidebar} Header={CitizenHeader} Component={CitizenServices} />} />
              <Route path="/citizen/documents" element={<Layout Sidebar={CitizenSidebar} Header={CitizenHeader} Component={CitizenDocuments} />} />
              <Route path="/citizen/upload-documents" element={<Layout Sidebar={CitizenSidebar} Header={CitizenHeader} Component={UploadDocuments} />} />
              <Route path="/citizen/update-profile" element={<Layout Sidebar={CitizenSidebar} Header={CitizenHeader} Component={CitizenUpdateProfile} />} />
            </Route>
          </Routes>
        </Router>
      </LanguageProvider>
    </AuthProvider>
  );
}

export default App;