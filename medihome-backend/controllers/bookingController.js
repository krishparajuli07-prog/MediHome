const pool = require('../models/db');

exports.getBookings = async (req, res) => {
  const [bookings] = await pool.query(
    `SELECT b.*, u.name as patient, s.name as service
     FROM bookings b
     JOIN users u ON b.user_id = u.id
     JOIN services s ON b.service_id = s.id`
  );
  res.json(bookings);
};

exports.createBooking = async (req, res) => {
  const { user_id, service_id, provider_id, date, time } = req.body;
  await pool.query(
    'INSERT INTO bookings (user_id, service_id, provider_id, date, time) VALUES (?, ?, ?, ?, ?)',
    [user_id, service_id, provider_id, date, time]
  );
  res.json({ msg: 'Booking created' });
};

exports.updateBooking = async (req, res) => {
  const { status } = req.body;
  await pool.query('UPDATE bookings SET status = ? WHERE id = ?', [status, req.params.id]);
  res.json({ msg: 'Booking updated' });
};

exports.deleteBooking = async (req, res) => {
  await pool.query('DELETE FROM bookings WHERE id = ?', [req.params.id]);
  res.json({ msg: 'Booking deleted' });
};