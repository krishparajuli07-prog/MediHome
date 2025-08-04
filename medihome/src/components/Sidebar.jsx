import React from 'react';
import { Link } from 'react-router-dom';
import styles from '../styles/Sidebar.module.css';
import { useLanguage } from '../contexts/LanguageContext';
import translations from '../translations';

function Sidebar({ role }) {
  const { language } = useLanguage();
  const t = translations[language];
  return (
    <aside className={styles.sidebar}>
      <nav>
        <ul>
          {role === 'patient' && <li><Link to="/patient-dashboard">{t.patientDashboard}</Link></li>}
          {role === 'provider' && <li><Link to="/provider-dashboard">{t.providerDashboard}</Link></li>}
          {role === 'admin' && (
            <>
              <li><Link to="/admin-dashboard">{t.adminDashboard}</Link></li>
              <li><Link to="/admin/users">User Management</Link></li>
              <li><Link to="/admin/services">Service Management</Link></li>
              <li><Link to="/admin/analytics">Analytics</Link></li>
              <li><Link to="/admin/notifications">Notifications</Link></li>
              <li><Link to="/admin/settings">Settings</Link></li>
              <li><Link to="/admin/register">Admin Registration</Link></li>
            </>
          )}
          <li><Link to="/profile">{t.profile}</Link></li>
          <li><Link to="/book">{t.bookAppointments}</Link></li>
          <li><Link to="/history">{t.trackHistory}</Link></li>
          <li><Link to="/support">{t.support}</Link></li>
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar; 