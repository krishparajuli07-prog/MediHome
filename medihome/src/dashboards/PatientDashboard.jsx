import React from 'react';
import styles from '../styles/PatientDashboard.module.css';
import { useLanguage } from '../contexts/LanguageContext';
import translations from '../translations';

function PatientDashboard() {
  const { language } = useLanguage();
  const t = translations[language];
  return (
    <div className={styles.dashboard}>
      <h2>{t.patientDashboard}</h2>
      <div className={styles.cards}>
        <div className={styles.card}>
          <h3>{t.bookAppointments}</h3>
          <p>{t.bookAppointmentsDesc}</p>
        </div>
        <div className={styles.card}>
          <h3>{t.trackHistory}</h3>
          <p>{t.trackHistoryDesc}</p>
        </div>
        <div className={styles.card}>
          <h3>{t.profile}</h3>
          <p>Update your personal information.</p>
        </div>
      </div>
    </div>
  );
}

export default PatientDashboard; 