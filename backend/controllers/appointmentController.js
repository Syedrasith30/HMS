const asyncHandler = require('express-async-handler');
const Appointment = require('../models/appointmentModel');

// @desc    Book an appointment
// @route   POST /api/appointments
// @access  Private/Patient
const bookAppointment = asyncHandler(async (req, res) => {
    const { doctorId, date, time, reason } = req.body;

    const appointment = await Appointment.create({
        patient: req.user._id,
        doctor: doctorId,
        date,
        time,
        reason
    });

    if (appointment) {
        res.status(201).json(appointment);
    } else {
        res.status(400);
        throw new Error('Invalid appointment data');
    }
});

// @desc    Get logged in user appointments
// @route   GET /api/appointments/my
// @access  Private/Patient
const getMyAppointments = asyncHandler(async (req, res) => {
    const appointments = await Appointment.find({ patient: req.user._id })
        .populate('doctor', 'specialization fees')
        .populate({
            path: 'doctor',
            populate: { path: 'user', select: 'name' }
        });
    res.json(appointments);
});

// @desc    Get appointments for a doctor
// @route   GET /api/appointments/doctor
// @access  Private/Doctor
const getDoctorAppointments = asyncHandler(async (req, res) => {
    // Find doctor profile first
    const Doctor = require('../models/doctorModel');
    const doctorProfile = await Doctor.findOne({ user: req.user._id });

    if (!doctorProfile) {
        res.status(404);
        throw new Error('Doctor profile not found');
    }

    const appointments = await Appointment.find({ doctor: doctorProfile._id })
        .populate('patient', 'name email phone');
    res.json(appointments);
});


module.exports = { bookAppointment, getMyAppointments, getDoctorAppointments };
