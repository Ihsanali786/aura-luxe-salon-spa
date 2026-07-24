const mongoose = require('mongoose');

const ExpertSchema = new mongoose.Schema({
  name: { type: String, required: true },
  title: { type: String, required: true },
  specialization: { type: String, required: true },
  experience: { type: String, required: true },
  photo: { type: String, required: true },
  rating: { type: Number, default: 4.9 },
  bio: { type: String, default: '' },
  availability: { type: [String], default: ['09:00 AM', '11:00 AM', '02:00 PM', '04:00 PM', '06:00 PM'] },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Expert', ExpertSchema);
