import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import translations from '../translations';
import styles from '../styles/Login.module.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { login, error, clearError, isAuthenticated } = useAuth();
  const { language } = useLanguage();
  const t = translations[language];

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    clearError();
    
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      console.error('Login error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.loginContainer}>
      <h2>{t.login.title}</h2>
      {error && <div className={styles.error}>{error}</div>}
      <form className={styles.form} onSubmit={handleSubmit}>
        <label>
          {t.login.email}
          <input
            type="email"
            value={email}
            required
            onChange={e => setEmail(e.target.value)}
            placeholder={t.login.emailPlaceholder}
            disabled={isLoading}
          />
        </label>
        <label>
          {t.login.password}
          <input
            type="password"
            value={password}
            required
            onChange={e => setPassword(e.target.value)}
            placeholder={t.login.passwordPlaceholder}
            disabled={isLoading}
          />
        </label>
        <button type="submit" disabled={isLoading}>
          {isLoading ? t.login.loggingIn : t.login.login}
        </button>
        <div className={styles.switch}>
          {t.login.noAccount} <Link to="/register">{t.login.register}</Link>
        </div>
      </form>
    </div>
  );
}

export default Login; 