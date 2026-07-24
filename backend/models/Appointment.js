const mongoose = require('mongoose');

const AppointmentSchema = new mongoose.Schema({
  bookingId: { type: String, required: true, unique: true },
  customerName: { type: String, required: true },
  customerEmail: { type: String, required: true },
  customerPhone: { type: String, required: true },
  serviceTitle: { type: String, required: true },
  servicePrice: { type: Number, required: true },
  expertName: { type: String, default: 'Senior Specialist' },
  date: { type: String, required: true },
  timeSlot: { type: String, required: true },
  packageTier: { type: String, default: 'Standard' },
  notes: { type: String, default: '' },
  status: { type: String, enum: ['Confirmed', 'Completed', 'Cancelled', 'Pending'], default: 'Confirmed' },
  qrCodeUrl: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Appointment', AppointmentSchema);
