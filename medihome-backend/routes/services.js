const express = require('express');
const router = express.Router();
const { getServices } = require('../controllers/serviceController');
const serviceController = require('../controllers/serviceController');
const { requireAdmin } = require('../middleware/roleMiddleware');

router.get('/', getServices);

router.patch('/:id/approve', requireAdmin, serviceController.approveService);
router.patch('/:id/reject', requireAdmin, serviceController.rejectService);

module.exports = router;