import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import LanguageToggle from './LanguageToggle';
import styles from '../styles/Header.module.css';
import logo from '../assets/logo.png';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import translations from '../translations';

function Header({ role, setRole }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { language, setLanguage } = useLanguage();
  const { user, logout } = useAuth();
  const t = translations[language];
  const location = useLocation();

  const handleLogout = () => {
    logout();
    setRole(null);
  };

  const navLinks = [
    { to: '/', label: t.home || 'Home' },
    { to: '/book', label: t.services },
    { to: '/about', label: t.about },
    { to: '/contact', label: t.contact },
    ...(user?.role === 'patient' ? [{ to: '/patient-dashboard', label: t.patientDashboard }] : []),
    ...(user?.role === 'provider' ? [{ to: '/provider-dashboard', label: t.providerDashboard }] : []),
    ...(user?.role === 'admin' ? [{ to: '/admin-dashboard', label: t.adminDashboard }] : []),
    ...(user ? [{ to: '/profile', label: t.profile }] : [])
  ];

  return (
    <header className={styles.header}>
      <div className={styles.logoNav}>
        {logo ? (
          <img src={logo} alt="MediHome Logo" className={styles.logo} />
        ) : (
          <span className={styles.logo}>MediHome</span>
        )}
        <nav className={`${styles.nav} ${menuOpen ? styles.open : ''}`}>
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              aria-current={location.pathname === link.to ? 'page' : undefined}
              className={location.pathname === link.to ? styles.active : ''}
            >
              {link.label}
            </Link>
          ))}
          {!user && (
            <Link to="/login">
              <span className={styles.userIcon} role="img" aria-label="user">👤</span>
              {t.login.login}/{t.register.register}
            </Link>
          )}
          {user && (
            <button className={styles.logoutBtn} onClick={handleLogout}>{t.logout}</button>
          )}
        </nav>
        <button className={styles.burger} onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          <span />
          <span />
          <span />
        </button>
      </div>
      <div className={styles.right}>
        <div className={styles.langDropdown}>
          <button className={styles.langBtn} onClick={() => setLanguage(language === 'en' ? 'np' : 'en')}>
            <span className={styles.globeIcon} role="img" aria-label="globe">🌐</span>
            {language === 'en' ? 'EN' : 'NP'}
          </button>
        </div>
        {user && <span className={styles.roleInfo}>Logged in as <b>{user.name}</b> ({user.role})</span>}
      </div>
    </header>
  );
}

export default Header;