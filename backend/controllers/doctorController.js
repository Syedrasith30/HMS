const asyncHandler = require('express-async-handler');
const Doctor = require('../models/doctorModel');
const User = require('../models/userModel');

// @desc    Get all doctors
// @route   GET /api/doctors
// @access  Private/Patient/Admin
const getDoctors = asyncHandler(async (req, res) => {
    const doctors = await Doctor.find({}).populate('user', 'name email phone');
    res.json(doctors);
});

// @desc    Get doctor by ID
// @route   GET /api/doctors/:id
// @access  Private
const getDoctorById = asyncHandler(async (req, res) => {
    const doctor = await Doctor.findById(req.params.id).populate('user', 'name email');
    if (doctor) {
        res.json(doctor);
    } else {
        res.status(404);
        throw new Error('Doctor not found');
    }
});

// @desc    Create a doctor profile
// @route   POST /api/doctors
// @access  Private/Admin
const createDoctor = asyncHandler(async (req, res) => {
    const { userId, specialization, experience, fees, availableSlots } = req.body;

    const doctorExists = await Doctor.findOne({ user: userId });
    if (doctorExists) {
        res.status(400);
        throw new Error('Doctor profile already exists');
    }

    const doctor = await Doctor.create({
        user: userId,
        specialization,
        experience,
        fees,
        availableSlots
    });

    if (doctor) {
        res.status(201).json(doctor);
    } else {
        res.status(400);
        throw new Error('Invalid doctor data');
    }
});

module.exports = { getDoctors, getDoctorById, createDoctor };
