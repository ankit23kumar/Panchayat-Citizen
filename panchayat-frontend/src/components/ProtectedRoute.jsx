// src/components/ProtectedRoute.jsx

import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './AuthContext'; // Import the useAuth hook

const ProtectedRoute = ({ requiredRole }) => {
  const { user } = useAuth(); // Get the currently logged-in user from the context

  // Check 1: Is the user logged in?
  // If the user object doesn't exist, they are not logged in.
  if (!user) {
    // Redirect them to the login page.
    return <Navigate to="/login" />;
  }

  // Check 2: Does the logged-in user have the correct role for this route?
  if (user.role !== requiredRole) {
    // If their role does not match, they are unauthorized.
    // Redirecting to login is a safe default.
    console.error(`Access Denied: User role is "${user.role}" but route requires "${requiredRole}"`);
    return <Navigate to="/login" />;
  }

  // If both checks pass, render the child component (e.g., the dashboard).
  return <Outlet />;
};

export default ProtectedRoute;