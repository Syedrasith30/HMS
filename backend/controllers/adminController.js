const asyncHandler = require('express-async-handler');
const User = require('../models/userModel');
const Doctor = require('../models/doctorModel');
const Appointment = require('../models/appointmentModel');

// @desc    Get Admin Dashboard Stats
// @route   GET /api/admin/stats
// @access  Private/Admin
const getDashboardStats = asyncHandler(async (req, res) => {
    const totalUsers = await User.countDocuments({});
    const totalDoctors = await Doctor.countDocuments({});
    const totalPatients = await User.countDocuments({ role: 'patient' });
    const totalAppointments = await Appointment.countDocuments({});
    
    // Revenue is sum of fees? Or hardcoded for now? 
    // Let's sum up fees from appointments if we had payment status. 
    // For now, let's keep revenue static or random as we don't have payment logic yet, 
    // OR just count appointments * average fee.
    // Let's just return counts for now.

    const stats = {
        totalUsers,
        totalDoctors,
        totalPatients,
        totalAppointments
    };

    res.json(stats);
});

// @desc    Add a new Doctor (User + Profile)
// @route   POST /api/admin/add-doctor
// @access  Private/Admin
const addDoctor = asyncHandler(async (req, res) => {
    const { name, email, password, phone, specialization, experience, fees, availableSlots } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
        res.status(400);
        throw new Error('User already exists');
    }

    // 1. Create User
    const user = await User.create({
        name,
        email,
        password,
        role: 'doctor',
        phone
    });

    if (user) {
        // 2. Create Doctor Profile
        try {
            const doctor = await Doctor.create({
                user: user._id,
                specialization,
                experience,
                fees,
                availableSlots: availableSlots || ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00']
            });

            res.status(201).json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                doctorProfile: doctor
            });
        } catch (error) {
            // Rollback User
            await User.findByIdAndDelete(user._id);
            res.status(400);
            throw new Error('Invalid doctor data. User creation rolled back.');
        }
    } else {
        res.status(400);
        throw new Error('Invalid user data');
    }
});

// @desc    Get all patients
// @route   GET /api/admin/patients
// @access  Private/Admin
const getAllPatients = asyncHandler(async (req, res) => {
    const patients = await User.find({ role: 'patient' }).select('-password');
    res.json(patients);
});

module.exports = { getDashboardStats, addDoctor, getAllPatients };
