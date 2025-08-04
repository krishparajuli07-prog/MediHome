import React, { useState } from 'react';
import styles from '../styles/BookingForm.module.css';
import { useLanguage } from '../contexts/LanguageContext';
import translations from '../translations';

function BookingForm() {
  const { language } = useLanguage();
  const t = translations[language];
  const [form, setForm] = useState({
    name: '',
    service: '',
    date: '',
    time: ''
  });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    // Add booking logic here
    alert('Booking submitted!');
  };

  return (
    <div className={styles.bookingForm}>
      <h2>{t.bookAppointments}</h2>
      <form className={styles.form} onSubmit={handleSubmit}>
        <label>
          Name
          <input
            name="name"
            type="text"
            value={form.name}
            required
            onChange={handleChange}
            placeholder="Enter your name"
          />
        </label>
        <label>
          {t.services}
          <select
            name="service"
            value={form.service}
            required
            onChange={handleChange}
          >
            <option value="">{t.services}</option>
            <option value="doctor">Doctor Visit</option>
            <option value="nurse">Nurse Visit</option>
            <option value="lab">Lab Test</option>
          </select>
        </label>
        <label>
          Date
          <input
            name="date"
            type="date"
            value={form.date}
            required
            onChange={handleChange}
          />
        </label>
        <label>
          Time
          <input
            name="time"
            type="time"
            value={form.time}
            required
            onChange={handleChange}
          />
        </label>
        <button type="submit">{t.bookAppointments}</button>
      </form>
    </div>
  );
}

export default BookingForm; 