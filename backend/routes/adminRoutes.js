const express = require('express');
const router = express.Router();
const { getDashboardStats, addDoctor, getAllPatients } = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/stats', protect, admin, getDashboardStats);
router.post('/add-doctor', protect, admin, addDoctor);
router.get('/patients', protect, admin, getAllPatients);

module.exports = router;
