const express = require('express');
const router = express.Router();
const { getFeedback, createFeedback } = require('../controllers/feedbackController');

router.get('/:provider_id', getFeedback);
router.post('/', createFeedback);

module.exports = router;