import React from 'react';
import '../../styles/global.css';

const dummyHistory = [
  { id: 1, date: '2025-07-01', service: 'Doctor Visit', status: 'Completed' },
  { id: 2, date: '2025-07-10', service: 'Lab Test Collection', status: 'Pending' }
];

function BookingHistory() {
  return (
    <div className={styles.history}>
      <h2>Booking History</h2>
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Service</th>
            <th>Status</th>
            <th>Receipt</th>
          </tr>
        </thead>
        <tbody>
          {dummyHistory.map(b => (
            <tr key={b.id}>
              <td>{b.date}</td>
              <td>{b.service}</td>
              <td>{b.status}</td>
              <td>
                <button>Download</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default BookingHistory;