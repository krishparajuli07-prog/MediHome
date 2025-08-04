const pool = require('../models/db');

exports.getUsers = async (req, res) => {
  const [users] = await pool.query('SELECT id, name, email, role FROM users');
  res.json(users);
};

exports.getUser = async (req, res) => {
  const [user] = await pool.query('SELECT id, name, email, role FROM users WHERE id = ?', [req.params.id]);
  res.json(user[0]);
};

exports.updateUser = async (req, res) => {
  const { name, role } = req.body;
  await pool.query('UPDATE users SET name = ?, role = ? WHERE id = ?', [name, role, req.params.id]);
  res.json({ msg: 'User updated' });
};

exports.deleteUser = async (req, res) => {
  await pool.query('DELETE FROM users WHERE id = ?', [req.params.id]);
  res.json({ msg: 'User deleted' });
};
exports.banUser = async (req, res) => {
  await pool.query('UPDATE users SET status = "banned" WHERE id = ?', [req.params.id]);
  res.json({ msg: 'User banned' });
};
exports.unbanUser = async (req, res) => {
  await pool.query('UPDATE users SET status = "active" WHERE id = ?', [req.params.id]);
  res.json({ msg: 'User unbanned' });
};