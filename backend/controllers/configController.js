const { getMemoryStore } = require('../utils/seeder');

const PRESETS = {
  Salon: {
    businessName: 'AURA Luxe Salon & Spa',
    businessType: 'Salon',
    tagline: 'Where Timeless Elegance Meets Modern Luxury Craftsmanship',
    heroHeadline: 'Haute Couture Beauty & Bespoke Hairistry',
    heroSubheadline: 'Experience Dior-level aesthetic perfection, 3D interactive ambiance, and bespoke artisan transformations.',
    accentColor: '#D4AF37' // Gold
  },
  Gym: {
    businessName: 'AURA Elite Performance Gym',
    businessType: 'Gym',
    tagline: 'Precision Athletic Conditioning & High-Performance Biohacking',
    heroHeadline: 'Peak Human Potential & Elite Athletics',
    heroSubheadline: 'State-of-the-art training facilities, private VIP coaching, cryotherapy, and custom biometric wellness plans.',
    accentColor: '#E63946' // Radiant Crimson
  },
  Restaurant: {
    businessName: 'AURA Haute Cuisine & Lounge',
    businessType: 'Restaurant',
    tagline: 'Michelin-Caliber Gastronomy & Artisanal Wine Pairing',
    heroHeadline: 'Sensory Culinary Masterpieces & Fine Dining',
    heroSubheadline: 'Experience epicurean elegance crafted by world-renowned chefs in an intimate obsidian luxury setting.',
    accentColor: '#F4A261' // Rich Copper Gold
  },
  Spa: {
    businessName: 'AURA Sanctuary Wellness & Hydro Spa',
    businessType: 'Spa',
    tagline: 'Holistic Mind Body Equilibrium & Thermal Hydrotherapy',
    heroHeadline: 'Transcendental Peace & Mineral Rejuvenation',
    heroSubheadline: 'Immerse your senses in custom soundscapes, Himalayan salt saunas, and 24K cellular thermal massages.',
    accentColor: '#2A9D8F' // Jade Emerald
  },
  Clinic: {
    businessName: 'AURA Medical Aesthetics & Bio-Clinic',
    businessType: 'Clinic',
    tagline: 'Board-Certified Dermatological Precision & Cellular Longevity',
    heroHeadline: 'Scientific Facial Architecture & Bio-Renewal',
    heroSubheadline: 'Cutting-edge dermatological lasers, stem-cell serums, and non-surgical facial sculpting by top specialists.',
    accentColor: '#00B4D8' // Cyber Azure Blue
  },
  'Photography Studio': {
    businessName: 'AURA Haute Visual & Film Studio',
    businessType: 'Photography Studio',
    tagline: 'Cinematic Fashion Editorial & High-Concept Production',
    heroHeadline: 'Vogue-Caliber Lighting & Fashion Visuals',
    heroSubheadline: 'Equipped with medium format cameras, custom 3D projection sets, and celebrity portrait direction.',
    accentColor: '#9D4EDD' // Violet Amethyst
  }
};

exports.getConfig = async (req, res) => {
  try {
    try {
      const SystemConfig = require('../models/SystemConfig');
      const cfg = await SystemConfig.findOne();
      if (cfg) return res.json({ success: true, data: cfg });
    } catch (e) {}

    res.json({ success: true, data: getMemoryStore().config });
  } catch (err) {
    res.json({ success: true, data: getMemoryStore().config });
  }
};

exports.updateConfig = async (req, res) => {
  try {
    const { businessType, ...customFields } = req.body;

    let updatedData = { ...req.body };

    // Apply preset defaults if a preset is requested
    if (businessType && PRESETS[businessType]) {
      updatedData = {
        ...PRESETS[businessType],
        ...customFields
      };
    }

    try {
      const SystemConfig = require('../models/SystemConfig');
      let cfg = await SystemConfig.findOne();
      if (!cfg) {
        cfg = await SystemConfig.create(updatedData);
      } else {
        Object.assign(cfg, updatedData);
        cfg.updatedAt = new Date();
        await cfg.save();
      }
      getMemoryStore().config = { ...getMemoryStore().config, ...updatedData };
      return res.json({ success: true, data: cfg, presets: Object.keys(PRESETS) });
    } catch (e) {
      getMemoryStore().config = { ...getMemoryStore().config, ...updatedData };
      return res.json({ success: true, data: getMemoryStore().config, presets: Object.keys(PRESETS) });
    }
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getPresetsList = (req, res) => {
  res.json({ success: true, presets: Object.keys(PRESETS) });
};
