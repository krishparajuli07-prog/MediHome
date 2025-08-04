import React, { useState } from 'react';
import styles from '../../styles/Notifications.module.css';

function Notifications() {
  const [msg, setMsg] = useState('');
  const [sent, setSent] = useState(false);

  const handleSend = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className={styles.notifications}>
      <h2>Send Notification</h2>
      <form onSubmit={handleSend}>
        <label>
          Message
          <input type="text" required value={msg} onChange={e => setMsg(e.target.value)} />
        </label>
        <button type="submit">Send</button>
      </form>
      {sent && <div className={styles.sent}>Notification sent! (static demo)</div>}
    </div>
  );
}

export default Notifications;