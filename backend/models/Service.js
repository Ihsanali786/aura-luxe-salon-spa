const mongoose = require('mongoose');

const ServiceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, required: true }, // e.g. Hair, Facial, Nails, Massage, Bridal, Packages
  price: { type: Number, required: true },
  originalPrice: { type: Number },
  duration: { type: String, required: true }, // e.g. "60 mins"
  description: { type: String, required: true },
  image: { type: String, required: true },
  features: [{ type: String }],
  rating: { type: Number, default: 4.9 },
  popular: { type: Boolean, default: false },
  badge: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Service', ServiceSchema);
