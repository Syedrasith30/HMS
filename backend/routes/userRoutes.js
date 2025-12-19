const express = require('express');
const router = express.Router();
const { authUser, registerUser, getUserProfile, updateUserProfile } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

const { searchPatients, updatePatientByDoctor } = require('../controllers/doctorUserController');

router.post('/', registerUser);
router.post('/login', authUser);
router.route('/profile')
    .get(protect, getUserProfile)
    .put(protect, updateUserProfile);
router.route('/search').get(protect, searchPatients);
router.route('/patient/:id').put(protect, updatePatientByDoctor);

module.exports = router;
