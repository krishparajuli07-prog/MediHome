import React from 'react';
import styles from '../styles/AdminDashboard.module.css';
import { useLanguage } from '../contexts/LanguageContext';
import translations from '../translations';

function AdminDashboard() {
  const { language } = useLanguage();
  const t = translations[language];
  return (
    <div className={styles.dashboard}>
      <h2>{t.adminDashboard}</h2>
      <div className={styles.cards}>
        <div className={styles.card}>
          <h3>{t.profile}</h3>
          <p>View and manage all users on the platform.</p>
        </div>
        <div className={styles.card}>
          <h3>{t.services}</h3>
          <p>Manage available healthcare services.</p>
        </div>
        <div className={styles.card}>
          <h3>{t.support}</h3>
          <p>{t.supportDesc}</p>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard; 