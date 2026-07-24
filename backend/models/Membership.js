const mongoose = require('mongoose');

const MembershipSchema = new mongoose.Schema({
  name: { type: String, required: true }, // e.g. Gold, Platinum, Royal VVIP
  price: { type: Number, required: true },
  period: { type: String, default: 'per month' },
  features: [{ type: String }],
  highlight: { type: Boolean, default: false },
  badgeText: { type: String, default: '' },
  discountPercent: { type: Number, default: 15 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Membership', MembershipSchema);
