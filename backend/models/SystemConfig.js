const mongoose = require('mongoose');

const SystemConfigSchema = new mongoose.Schema({
  businessName: { type: String, default: 'AURA Luxe Salon & Spa' },
  businessType: { 
    type: String, 
    enum: ['Salon', 'Gym', 'Restaurant', 'Spa', 'Clinic', 'Photography Studio'], 
    default: 'Salon' 
  },
  tagline: { type: String, default: 'Where Timeless Elegance Meets Modern Luxury Craftsmanship' },
  heroHeadline: { type: String, default: 'Haute Couture Beauty & Bespoke Wellness' },
  heroSubheadline: { type: String, default: 'Experience Dior-level aesthetic perfection, 3D interactive ambiance, and bespoke artisan transformations.' },
  accentColor: { type: String, default: '#D4AF37' }, // Champagne gold default
  phone: { type: String, default: '+1 (800) 998-AURA' },
  email: { type: String, default: 'concierge@auraluxe.com' },
  address: { type: String, default: '740 Park Avenue, Penthouse B, Manhattan, NY' },
  currencySymbol: { type: String, default: '$' },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('SystemConfig', SystemConfigSchema);
