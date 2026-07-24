const express = require('express');
const router = express.Router();
const { getAnalytics, sendCustomerEmail } = require('../controllers/adminController');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/analytics', protect, adminOnly, getAnalytics);
router.post('/email', protect, adminOnly, sendCustomerEmail);

module.exports = router;
