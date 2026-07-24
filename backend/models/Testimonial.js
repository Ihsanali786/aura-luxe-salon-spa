const mongoose = require('mongoose');

const TestimonialSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, default: 'VIP Member' },
  avatar: { type: String, required: true },
  comment: { type: String, required: true },
  rating: { type: Number, default: 5 },
  luxuryScore: { type: String, default: '10/10' },
  verified: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Testimonial', TestimonialSchema);
