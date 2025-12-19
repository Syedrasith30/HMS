const express = require('express');
const router = express.Router();
const { bookAppointment, getMyAppointments, getDoctorAppointments } = require('../controllers/appointmentController');
const { protect, doctor } = require('../middleware/authMiddleware');

router.route('/').post(protect, bookAppointment);
router.route('/my').get(protect, getMyAppointments);
router.route('/doctor').get(protect, doctor, getDoctorAppointments);

module.exports = router;
