const express = require('express');
const router = express.Router();
const { getUsers, getUser, updateUser, deleteUser } = require('../controllers/userController');
const userController = require('../controllers/userController');
const requireAdmin = require('../middleware/requireAdmin');

router.get('/', getUsers);
router.get('/:id', getUser);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);


router.patch('/:id/ban', requireAdmin, userController.banUser);
router.patch('/:id/unban', requireAdmin, userController.unbanUser);

module.exports = router;