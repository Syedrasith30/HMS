const express = require('express');
const router = express.Router();
const { getDoctors, getDoctorById, createDoctor } = require('../controllers/doctorController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').get(protect, getDoctors).post(protect, admin, createDoctor);
router.route('/:id').get(protect, getDoctorById);

module.exports = router;
