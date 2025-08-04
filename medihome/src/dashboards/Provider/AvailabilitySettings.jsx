import React, { useState } from 'react';
import "../../styles/global.css";

function AvailabilitySettings() {
  const [hours, setHours] = useState('');
  const [serviceType, setServiceType] = useState('');
  const [location, setLocation] = useState('');

  return (
    <div className={styles.availability}>
      <h2>Availability Settings</h2>
      <form>
        <label>
          Working Hours
          <input type="text" placeholder="e.g. 9am-5pm" value={hours} onChange={e => setHours(e.target.value)} />
        </label>
        <label>
          Service Types
          <input type="text" placeholder="e.g. Doctor, Lab" value={serviceType} onChange={e => setServiceType(e.target.value)} />
        </label>
        <label>
          Location Range
          <input type="text" placeholder="e.g. Kathmandu, Lalitpur" value={location} onChange={e => setLocation(e.target.value)} />
        </label>
        <button type="button">Save</button>
      </form>
    </div>
  );
}

export default AvailabilitySettings;