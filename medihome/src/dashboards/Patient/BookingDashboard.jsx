import React, { useState } from 'react';
import "../../styles/global.css";

const services = [
  { id: 1, name: 'Doctor Visit' },
  { id: 2, name: 'Home Nursing' },
  { id: 3, name: 'Lab Test Collection' },
  { id: 4, name: 'Equipment Rental' }
];

function BookingDashboard() {
  const [selected, setSelected] = useState(null);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [booked, setBooked] = useState(false);

  const handleBook = (e) => {
    e.preventDefault();
    setBooked(true);
  };

  return (
    <div className={styles.dashboard}>
      <h2>Book a Service</h2>
      <form className={styles.form} onSubmit={handleBook}>
        <label>
          Service
          <select required value={selected || ''} onChange={e => setSelected(e.target.value)}>
            <option value="" disabled>Select service</option>
            {services.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
          </select>
        </label>
        <label>
          Date
          <input type="date" required value={date} onChange={e => setDate(e.target.value)} />
        </label>
        <label>
          Time
          <input type="time" required value={time} onChange={e => setTime(e.target.value)} />
        </label>
        <button type="submit">Book Appointment</button>
      </form>
      {booked && <div className={styles.success}>Booking successful! (dummy)</div>}
    </div>
  );
}

export default BookingDashboard;