const pool = require('../models/db');

exports.getServices = async (req, res) => {
  const [services] = await pool.query('SELECT * FROM services');
  res.json(services);
};
exports.approveService = async (req, res) => {
  await pool.query('UPDATE services SET status = "approved" WHERE id = ?', [req.params.id]);
  res.json({ msg: 'Service approved' });
};
exports.rejectService = async (req, res) => {
  await pool.query('UPDATE services SET status = "rejected" WHERE id = ?', [req.params.id]);
  res.json({ msg: 'Service rejected' });
};