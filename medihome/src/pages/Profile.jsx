import React from 'react';
import styles from '../styles/Profile.module.css';
import { useLanguage } from '../contexts/LanguageContext';
import translations from '../translations';

function Profile() {
  const { language } = useLanguage();
  const t = translations[language];
  return (
    <div className={styles.profile}>
      <h2>{t.profile}</h2>
      <div className={styles.infoSection}>
        <div className={styles.avatar}></div>
        <div className={styles.info}>
          <p><b>Name:</b> John Doe</p>
          <p><b>Email:</b> johndoe@email.com</p>
          <p><b>Role:</b> Patient</p>
        </div>
      </div>
      <div className={styles.actions}>
        <button>Edit Profile</button>
        <button>Change Password</button>
      </div>
    </div>
  );
}

export default Profile; 