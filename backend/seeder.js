const mongoose = require('mongoose');
const dotenv = require('dotenv');
const users = require('./data/users');
const User = require('./models/userModel');
const Doctor = require('./models/doctorModel');
const Appointment = require('./models/appointmentModel');
const connectDB = require('./config/db');

// Explicit config load
dotenv.config();

connectDB();

const importData = async () => {
    try {
        await Appointment.deleteMany();
        await Doctor.deleteMany();
        await User.deleteMany();

        // 1. Create Users
        const createdUsers = [];
        for (const user of users) {
             const u = await User.create(user);
             createdUsers.push(u);
        }

        const adminUser = createdUsers[0]; // Admin
        const doctorUser = createdUsers[1]; // Doctor
        const patientUser = createdUsers[2]; // Patient

        // 2. Create Profile for Doctor
        const doctorProfile = await Doctor.create({
            user: doctorUser._id,
            specialization: 'Cardiologist',
            experience: 10,
            fees: 150,
            availableSlots: ['09:00', '10:00', '11:00', '14:00']
        });

        // 3. Create Sample Appointment
        await Appointment.create({
            patient: patientUser._id,
            doctor: doctorProfile._id,
            date: new Date(),
            time: '09:00',
            reason: 'Routine Checkup'
        });

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

const destroyData = async () => {
    try {
        await User.deleteMany();
        await Doctor.deleteMany();
        await Appointment.deleteMany();

        console.log('Data Destroyed!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    destroyData();
} else {
    importData();
}
