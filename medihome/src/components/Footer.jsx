import React from 'react';
import styles from '../styles/Footer.module.css';

function Footer() {
  return (
    <footer className={styles.footer}>
      <div>
        <b>MediHome</b> &copy; {new Date().getFullYear()}
      </div>
      <div>
        Contact: <a href="mailto:info@medihome.com">info@medihome.com</a> | +977-1-1234567
      </div>
      <div>
        <a href="#" aria-label="Facebook">FB</a> | <a href="#" aria-label="Twitter">TW</a> | <a href="#" aria-label="Instagram">IG</a>
      </div>
    </footer>
  );
}

export default Footer;