const mongoose = require('mongoose');

const doctorSchema = mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    specialization: { type: String, required: true },
    experience: { type: Number, default: 0 },
    qualifications: { type: String },
    availableSlots: [{ type: String }], // e.g., ["10:00-11:00", "11:00-12:00"]
    fees: { type: Number, default: 0 },
}, { timestamps: true });

const Doctor = mongoose.model('Doctor', doctorSchema);
module.exports = Doctor;
