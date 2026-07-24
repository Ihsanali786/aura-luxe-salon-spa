const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');

// Seed Data Definition
const initialSystemConfig = {
  businessName: 'AURA Luxe Salon & Spa',
  businessType: 'Salon',
  tagline: 'Where Timeless Elegance Meets Modern Luxury Craftsmanship',
  heroHeadline: 'Haute Couture Beauty & Bespoke Wellness',
  heroSubheadline: 'Experience Dior-level aesthetic perfection, 3D interactive visual ambiance, and bespoke artisan transformations.',
  accentColor: '#D4AF37',
  phone: '+1 (800) 998-AURA',
  email: 'concierge@auraluxe.com',
  address: '740 Park Avenue, Penthouse B, Manhattan, NY',
  currencySymbol: '$'
};

const initialServices = [
  {
    _id: 'srv_1',
    title: 'Imperial Caviar Hair Rejuvenation Ritual',
    category: 'Hair Spa',
    price: 280,
    originalPrice: 350,
    duration: '90 mins',
    description: 'Ultra-luxurious cellular hair transformation infused with rare Caspian caviar extract, cold-pressed botanical oils, and micro-particle steam hydration.',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80',
    features: ['Rare Caviar Extract Treatment', 'Deep Scalp Micro-Circulation Massage', 'Thermal Keratin Infusion', 'Custom Blowout Styling'],
    rating: 4.98,
    popular: true,
    badge: 'Signature Luxury'
  },
  {
    _id: 'srv_2',
    title: '24K Liquid Gold Radiance Facial',
    category: 'Facial',
    price: 320,
    originalPrice: 400,
    duration: '75 mins',
    description: 'High-performance anti-aging facial incorporating pure 24-karat gold leaf flakes, hyaluronic acid infusion, and non-invasive LED phototherapy.',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80',
    features: ['24K Pure Gold Leaf Mask', 'Ultrasonic Pore Cleansing', 'Infrared LED Collagen Boost', 'Cryo-Sculpting Facial Globe Massage'],
    rating: 5.0,
    popular: true,
    badge: 'Bestseller'
  },
  {
    _id: 'srv_3',
    title: 'Artisan Diamond Dust Nail Sculpture',
    category: 'Nail Art',
    price: 150,
    originalPrice: 190,
    duration: '60 mins',
    description: 'Precision Japanese gel manicure embellished with Swarovski crystals, crushed diamond dust topcoat, and organic rose oil hand treatment.',
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=80',
    features: ['Bespoke Japanese Gel Artistry', 'Hand Exfoliating Rose Scrub', 'Diamond Dust Gloss Topcoat', 'Paraffin Wax Hydration'],
    rating: 4.95,
    popular: false,
    badge: 'Artisan Selection'
  },
  {
    _id: 'srv_4',
    title: 'Haute Couture Bridal Aesthetics Suite',
    category: 'Bridal Makeup',
    price: 650,
    originalPrice: 800,
    duration: '180 mins',
    description: 'Complete royal wedding makeover featuring HD airbrush cosmetics, luxury lash couture, custom hair design, and champagne concierge service.',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=800&q=80',
    features: ['HD Airbrush Waterproof Makeup', 'Custom Mink Lash Styling', 'Intricate Updo Architecture', 'Private VVIP Suite & Champagne'],
    rating: 5.0,
    popular: true,
    badge: 'Royal VVIP'
  },
  {
    _id: 'srv_5',
    title: 'French Balayage & Olaplex Sculpting',
    category: 'Hair Treatment',
    price: 340,
    originalPrice: 420,
    duration: '150 mins',
    description: 'Hand-painted dimensional French balayage highlights coupled with molecular Olaplex bond builder and customized gloss toning.',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80',
    features: ['Precision Balayage Hand Painting', 'Molecular Bond Rebuilding', 'Custom Gloss Tone Formulation', 'Silk Shine Heat Protection'],
    rating: 4.96,
    popular: true,
    badge: 'Trending'
  },
  {
    _id: 'srv_6',
    title: 'Hot Stone & Himalayan Salt Ritual Massage',
    category: 'Massage',
    price: 260,
    originalPrice: 320,
    duration: '90 mins',
    description: 'Holistic deep tissue massage using heated basalt stones, mineral-rich pink Himalayan salt globes, and aromatherapeutic lavender oils.',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80',
    features: ['Volcanic Basalt Stone Therapy', 'Himalayan Salt Detox Scrub', 'Aromatherapeutic Essential Oils', 'Pressure Point Tension Release'],
    rating: 4.97,
    popular: false,
    badge: 'Holistic Zen'
  }
];

const initialExperts = [
  {
    _id: 'exp_1',
    name: 'Elena Rostova',
    title: 'Master Hair Sculptor & Creative Director',
    specialization: 'French Balayage & Royal Hair Restoration',
    experience: '14+ Years (Paris / Dubai)',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&q=80',
    rating: 5.0,
    bio: 'Former Paris Fashion Week lead stylist specializing in couture coloring techniques and holistic scalp revitalization.'
  },
  {
    _id: 'exp_2',
    name: 'Dr. Marcus Vance',
    title: 'Dermatological Aesthetics Specialist',
    specialization: '24K Gold Facials & Anti-Aging Cellular Therapy',
    experience: '12+ Years (Harley St, London)',
    photo: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=500&q=80',
    rating: 4.98,
    bio: 'Renowned expert in non-invasive skin rejuvenation, collagen synthesis, and high-precision luxury facial sculpting.'
  },
  {
    _id: 'exp_3',
    name: 'Sophia Chen',
    title: 'Haute Couture Makeup Artist',
    specialization: 'Bridal Glamour & Airbrush Cosmetics',
    experience: '10+ Years (New York / Milan)',
    photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&q=80',
    rating: 4.99,
    bio: 'Celebrity makeup artist featured in Vogue and Elle, crafted to elevate natural contours into red-carpet perfection.'
  }
];

const initialGallery = [
  {
    _id: 'gal_1',
    title: 'Golden Balayage & Crown Restoration',
    category: 'Hair Transformations',
    beforeImage: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=800&q=80',
    afterImage: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80',
    description: 'Replaced brassy undertones with multi-dimensional champagne tones using our French Balayage technique.',
    expertName: 'Elena Rostova'
  },
  {
    _id: 'gal_2',
    title: '24K Gold Cellular Skin Revival',
    category: 'Skin Perfection',
    beforeImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=80',
    afterImage: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80',
    description: 'Targeted hyperpigmentation and fine lines with 24K gold foil infusion and infrared collagen activation.',
    expertName: 'Dr. Marcus Vance'
  },
  {
    _id: 'gal_3',
    title: 'Royal Bridal Aesthetic Couture',
    category: 'Bridal Transformations',
    beforeImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&q=80',
    afterImage: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=800&q=80',
    description: 'Complete red-carpet transformation incorporating airbrush foundation, custom lash extensions, and crystal updo.',
    expertName: 'Sophia Chen'
  }
];

const initialBlogs = [
  {
    _id: 'blog_1',
    title: 'The Science of 24K Gold in Haute Dermatological Skincare',
    excerpt: 'Explore how microscopic pure gold particles stimulate cellular turnover and amplify skin radiance.',
    content: 'Gold has been prized for millennia not only as a currency of kings, but as an aesthetic elixir. Modern dermatology confirms that 24-karat gold nano-particles accelerate electron transfer across skin cell membranes, boosting natural collagen production and blunting free-radical degradation...',
    author: 'Dr. Marcus Vance',
    category: 'Dermatology & Radiance',
    image: 'https://images.unsplash.com/photo-1512290900673-7002fa839818?w=800&q=80',
    readTime: '5 min read'
  },
  {
    _id: 'blog_2',
    title: 'French Balayage vs. Traditional Highlights: The Art of Subtle Dimension',
    excerpt: 'Why hand-painted balayage creates seamless grow-out lines and unmatched luminous depth.',
    content: 'Unlike foil highlighting which creates regimented streaks, French Balayage is a freehand painterly process tailored strictly to the architectural contours of your face and scalp...',
    author: 'Elena Rostova',
    category: 'Couture Hairistry',
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=800&q=80',
    readTime: '4 min read'
  }
];

const initialTestimonials = [
  {
    _id: 'tst_1',
    name: 'Duchess Victoria Vance',
    role: 'VVIP Member',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80',
    comment: 'AURA Luxe feels like stepping into a private Parisian salon on Place Vendôme. The 24K Liquid Gold facial transformed my skin ahead of the Met Gala.',
    rating: 5,
    luxuryScore: '10/10'
  },
  {
    _id: 'tst_2',
    name: 'Isabella Sterling',
    role: 'Fashion Director',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&q=80',
    comment: 'The French Balayage by Elena is perfection. Smooth Lenis ambient vibe, champagne served at the workstation, and immaculate results.',
    rating: 5,
    luxuryScore: '10/10'
  },
  {
    _id: 'tst_3',
    name: 'Charlotte De Witt',
    role: 'Entrepreneur & Collector',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=200&q=80',
    comment: 'The QR booking confirmation and instant digital pass make scheduling effortless. Truly Apple-grade UI with Dior-grade service quality.',
    rating: 5,
    luxuryScore: '10/10'
  }
];

const initialFaqs = [
  {
    _id: 'faq_1',
    question: 'How far in advance should I reserve a VVIP appointment?',
    answer: 'We recommend booking 3 to 7 days in advance for weekend slots and 4 weeks prior for Haute Couture Bridal suites.',
    category: 'Reservations'
  },
  {
    _id: 'faq_2',
    question: 'What is included in the VVIP Royal Membership?',
    answer: 'Royal VVIP members enjoy unlimited priority reservations, a complimentary 24K Gold facial monthly, custom gift suites, and private champagne room access.',
    category: 'Memberships'
  },
  {
    _id: 'faq_3',
    question: 'Are your products cruelty-free and dermatologically certified?',
    answer: 'Yes, 100% of our products are bio-organic, cruelty-free, and formulated by top dermatological laboratories in Switzerland and France.',
    category: 'Products & Safety'
  }
];

const initialMemberships = [
  {
    _id: 'mem_1',
    name: 'Gold Privilege Pass',
    price: 199,
    period: 'per month',
    features: ['1 Signature Service Monthly', '15% Off All Add-on Treatments', 'Complimentary Champagne Concierge', 'Priority Booking Window'],
    highlight: false,
    badgeText: 'Essential Luxury',
    discountPercent: 15
  },
  {
    _id: 'mem_2',
    name: 'Platinum Prestige Club',
    price: 399,
    period: 'per month',
    features: ['2 Signature Services Monthly', '25% Off All Add-ons & Products', 'Private VVIP Suite Upgrade', 'Complimentary Express Blowouts', 'Valet Parking Included'],
    highlight: true,
    badgeText: 'Most Popular',
    discountPercent: 25
  },
  {
    _id: 'mem_3',
    name: 'Royal Diamond Sovereign',
    price: 899,
    period: 'per month',
    features: ['Unlimited Premium Hair & Facial Services', '35% Off All Couture Packages', 'Personal Lead Artisan Assigned', '24/7 Dedicated Concierge Hotline', 'Home / Penthouse Visit Privilege'],
    highlight: false,
    badgeText: 'Ultra VVIP',
    discountPercent: 35
  }
];

const initialAppointments = [
  {
    _id: 'app_1',
    bookingId: 'AURA-88219',
    customerName: 'Lady Catherine Howard',
    customerEmail: 'catherine@luxurymail.com',
    customerPhone: '+1 212-555-0199',
    serviceTitle: '24K Liquid Gold Radiance Facial',
    servicePrice: 320,
    expertName: 'Dr. Marcus Vance',
    date: '2026-07-28',
    timeSlot: '02:00 PM',
    packageTier: 'Platinum Prestige',
    notes: 'Please prepare the private penthouse suite.',
    status: 'Confirmed',
    createdAt: new Date()
  }
];

// In-Memory Global Store state (for robust zero-downtime operation)
let memoryStore = {
  config: { ...initialSystemConfig },
  services: [...initialServices],
  experts: [...initialExperts],
  gallery: [...initialGallery],
  blogs: [...initialBlogs],
  testimonials: [...initialTestimonials],
  faqs: [...initialFaqs],
  memberships: [...initialMemberships],
  appointments: [...initialAppointments],
  users: []
};

const getMemoryStore = () => memoryStore;

const seedDatabase = async () => {
  console.log('[Seeder]: Initializing Default System Branding & Data Stores...');
  // Password hash for admin user (admin123)
  const salt = await bcrypt.genSalt(10);
  const adminPasswordHash = await bcrypt.hash('admin123', salt);
  
  memoryStore.users = [
    {
      _id: 'usr_admin',
      name: 'AURA Master Administrator',
      email: 'admin@auraluxe.com',
      password: adminPasswordHash,
      role: 'admin'
    }
  ];

  try {
    const Service = require('../models/Service');
    const SystemConfig = require('../models/SystemConfig');
    const User = require('../models/User');

    if (mongoose.connection.readyState === 1) {
      await Service.deleteMany({});
      await Service.insertMany(initialServices);
      await SystemConfig.deleteMany({});
      await SystemConfig.create(initialSystemConfig);
      await User.deleteMany({ email: 'admin@auraluxe.com' });
      await User.create({
        name: 'AURA Master Administrator',
        email: 'admin@auraluxe.com',
        password: adminPasswordHash,
        role: 'admin'
      });
      console.log('[Seeder]: MongoDB Database Seeded Successfully with Luxury Datasets!');
    }
  } catch (err) {
    console.log('[Seeder Note]: Running with In-Memory luxury store fallback.');
  }
};

module.exports = {
  seedDatabase,
  getMemoryStore,
  initialServices,
  initialExperts,
  initialGallery,
  initialBlogs,
  initialTestimonials,
  initialFaqs,
  initialMemberships
};
