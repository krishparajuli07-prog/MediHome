import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import translations from '../translations';
import styles from '../styles/Register.module.css';

function Register() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirm: '',
    role: 'patient'
  });
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { register, error, clearError, isAuthenticated } = useAuth();
  const { language } = useLanguage();
  const t = translations[language];

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (form.password !== form.confirm) {
      alert(t.register.passwordMismatch);
      return;
    }
    
    setIsLoading(true);
    clearError();
    
    try {
      const { confirm, ...userData } = form;
      await register(userData);
      alert(t.register.success);
      navigate('/login');
    } catch (err) {
      console.error('Registration error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.registerContainer}>
      <h2>{t.register.title}</h2>
      {error && <div className={styles.error}>{error}</div>}
      <form className={styles.form} onSubmit={handleSubmit}>
        <label>
          {t.register.name}
          <input
            name="name"
            type="text"
            value={form.name}
            required
            onChange={handleChange}
            placeholder={t.register.namePlaceholder}
            disabled={isLoading}
          />
        </label>
        <label>
          {t.register.email}
          <input
            name="email"
            type="email"
            value={form.email}
            required
            onChange={handleChange}
            placeholder={t.register.emailPlaceholder}
            disabled={isLoading}
          />
        </label>
        <label>
          {t.register.password}
          <input
            name="password"
            type="password"
            value={form.password}
            required
            onChange={handleChange}
            placeholder={t.register.passwordPlaceholder}
            disabled={isLoading}
          />
        </label>
        <label>
          {t.register.confirmPassword}
          <input
            name="confirm"
            type="password"
            value={form.confirm}
            required
            onChange={handleChange}
            placeholder={t.register.confirmPasswordPlaceholder}
            disabled={isLoading}
          />
        </label>
        <label>
          {t.register.role}
          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            disabled={isLoading}
          >
            <option value="patient">{t.register.patient}</option>
            <option value="provider">{t.register.provider}</option>
          </select>
        </label>
        <button type="submit" disabled={isLoading}>
          {isLoading ? t.register.registering : t.register.register}
        </button>
        <div className={styles.switch}>
          {t.register.haveAccount} <Link to="/login">{t.register.login}</Link>
        </div>
      </form>
    </div>
  );
}

export default Register; 