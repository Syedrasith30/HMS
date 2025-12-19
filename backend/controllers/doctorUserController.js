const asyncHandler = require('express-async-handler');
const User = require('../models/userModel');

// @desc    Search patients by name or phone
// @route   GET /api/users/search
// @access  Private/Doctor/Admin
const searchPatients = asyncHandler(async (req, res) => {
    const keyword = req.query.keyword ? {
        $or: [
            { name: { $regex: req.query.keyword, $options: 'i' } },
            { phone: { $regex: req.query.keyword, $options: 'i' } }
        ]
    } : {};

    const patients = await User.find({ ...keyword, role: 'patient' }).select('-password');
    res.json(patients);
});

// @desc    Update patient profile by doctor
// @route   PUT /api/users/patient/:id
// @access  Private/Doctor
const updatePatientByDoctor = asyncHandler(async (req, res) => {
    const user = await User.findById(req.params.id);

    if (user && user.role === 'patient') {
        user.name = req.body.name || user.name;
        user.email = req.body.email || user.email;
        user.phone = req.body.phone || user.phone;
        
        const updatedUser = await user.save();
        res.json({
            _id: updatedUser._id,
            name: updatedUser.name,
            email: updatedUser.email,
            phone: updatedUser.phone
        });
    } else {
        res.status(404);
        throw new Error('Patient not found');
    }
});

module.exports = { searchPatients, updatePatientByDoctor };
