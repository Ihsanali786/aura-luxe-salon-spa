const { getMemoryStore } = require('../utils/seeder');

// Experts
exports.getExperts = (req, res) => res.json({ success: true, data: getMemoryStore().experts });

// Gallery
exports.getGallery = (req, res) => res.json({ success: true, data: getMemoryStore().gallery });

// Blogs
exports.getBlogs = (req, res) => res.json({ success: true, data: getMemoryStore().blogs });

// Testimonials
exports.getTestimonials = (req, res) => res.json({ success: true, data: getMemoryStore().testimonials });

// FAQs
exports.getFaqs = (req, res) => res.json({ success: true, data: getMemoryStore().faqs });

// Memberships
exports.getMemberships = (req, res) => res.json({ success: true, data: getMemoryStore().memberships });
