const pool = require('../models/db');

exports.getFeedback = async (req, res) => {
  const [feedback] = await pool.query('SELECT * FROM feedback WHERE provider_id = ?', [req.params.provider_id]);
  res.json(feedback);
};

exports.createFeedback = async (req, res) => {
  const { booking_id, user_id, provider_id, rating, comment } = req.body;
  await pool.query(
    'INSERT INTO feedback (booking_id, user_id, provider_id, rating, comment) VALUES (?, ?, ?, ?, ?)',
    [booking_id, user_id, provider_id, rating, comment]
  );
  res.json({ msg: 'Feedback submitted' });
};