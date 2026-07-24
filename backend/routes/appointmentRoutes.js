const express = require('express');
const router = express.Router();
const { createAppointment, getAppointments, updateAppointmentStatus } = require('../controllers/appointmentController');
const { protect, adminOnly } = require('../middleware/auth');

router.post('/', createAppointment);
router.get('/', protect, adminOnly, getAppointments);
router.put('/:id/status', protect, adminOnly, updateAppointmentStatus);

module.exports = router;
