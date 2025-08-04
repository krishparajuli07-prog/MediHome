import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Book from './pages/Book';
import Contact from './pages/Contact';
import About from './pages/About';

// Patient Dashboards
import BookingDashboard from './dashboards/Patient/BookingDashboard';
import BookingHistory from './dashboards/Patient/Booking History';
import SupportChat from './dashboards/Patient/SupportChat';

// Admin Dashboards
import AdminDashboard from './dashboards/Admin/AdminDashboard';
import UserManagement from './dashboards/Admin/UserManagement';
import ServiceManagement from './dashboards/Admin/ServiceManagement';
import Analytics from './dashboards/Admin/Analytics';
import Notifications from './dashboards/Admin/Notifications';
import Settings from './dashboards/Admin/Settings';
import AdminRegister from './dashboards/Admin/AdminRegister';
// import Notifications from './dashboards/Admin/Notifications';

// Provider Dashboards
import ProviderPanel from './dashboards/Provider/ProviderPanel';
import AvailabilitySettings from './dashboards/Provider/AvailabilitySettings';
import FeedbackReview from './dashboards/Provider/FeedbackReview';
import PatientDashboard from './dashboards/PatientDashboard';
import ProviderDashboard from './dashboards/ProviderDashboard';
import Profile from './pages/Profile';
import BookingForm from './pages/BookingForm';
import Sidebar from './components/Sidebar';
import ProtectedRoute from './components/ProtectedRoute';
import { LanguageProvider } from './contexts/LanguageContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';

function AppContent() {
  const { user } = useAuth();
  const role = user?.role || null;

  return (
    <>
      <Header role={role} />
      <main>
        <Routes>
          <Route path="/" element={<Home role={role} />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/patient-dashboard" element={
            <ProtectedRoute role="patient" userRole={role}>
              <div style={{ display: 'flex', gap: '2rem' }}>
                <Sidebar role={role} />
                <PatientDashboard />
              </div>
            </ProtectedRoute>
          } />
          <Route path="/provider-dashboard" element={
            <ProtectedRoute role="provider" userRole={role}>
              <div style={{ display: 'flex', gap: '2rem' }}>
                <Sidebar role={role} />
                <ProviderDashboard />
              </div>
            </ProtectedRoute>
          } />
          <Route path="/admin-dashboard" element={
            <ProtectedRoute role="admin" userRole={role}>
              <div style={{ display: 'flex', gap: '2rem' }}>
                <Sidebar role={role} />
                <AdminDashboard />
              </div>
            </ProtectedRoute>
          } />
          <Route path="/profile" element={
            <ProtectedRoute userRole={role}>
              <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center' }}>
                <Sidebar role={role} />
                <Profile />
              </div>
            </ProtectedRoute>
          } />
          <Route path="/book" element={<BookingForm />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />

          {/* Patient Dashboards */}
          {role === 'patient' && (
            <>
              <Route path="/dashboard" element={<BookingDashboard />} />
              <Route path="/history" element={<BookingHistory />} />
              <Route path="/support" element={<SupportChat />} />
            </>
          )}

          {/* Admin Dashboards */}
          {role === 'admin' && (
            <>
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/users" element={<UserManagement />} />
              <Route path="/admin/services" element={<ServiceManagement />} />
              <Route path="/admin/analytics" element={<Analytics />} />
              <Route path="/admin/notifications" element={<Notifications />} />
              <Route path="/admin/settings" element={<Settings />} />
              <Route path="/admin/register" element={<AdminRegister />} />
            </>
          )}

          {/* Provider Dashboards */}
          {role === 'provider' && (
            <>
              <Route path="/provider" element={<ProviderPanel />} />
              <Route path="/provider/availability" element={<AvailabilitySettings />} />
              <Route path="/provider/feedback" element={<FeedbackReview />} />
            </>
          )}
        </Routes>
      </main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <Router>
          <AppContent />
        </Router>
      </LanguageProvider>
    </AuthProvider>
  );
}

export default App;