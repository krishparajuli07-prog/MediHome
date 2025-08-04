import React from 'react';
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ role: requiredRole, userRole, children }) {
  if (!userRole) {
    // Not logged in
    return <Navigate to="/login" replace />;
  }
  if (requiredRole && userRole !== requiredRole) {
    // Logged in but wrong role
    return <Navigate to="/" replace />;
  }
  return children;
}

export default ProtectedRoute; 