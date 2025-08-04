const pool = require('../models/db');

exports.getNotifications = async (req, res) => {
  const [notifications] = await pool.query('SELECT * FROM notifications WHERE user_id = ?', [req.params.user_id]);
  res.json(notifications);
};

exports.createNotification = async (req, res) => {
  const { user_id, message } = req.body;
  await pool.query('INSERT INTO notifications (user_id, message) VALUES (?, ?)', [user_id, message]);
  res.json({ msg: 'Notification sent' });
};