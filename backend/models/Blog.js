const mongoose = require('mongoose');

const BlogSchema = new mongoose.Schema({
  title: { type: String, required: true },
  excerpt: { type: String, required: true },
  content: { type: String, required: true },
  author: { type: String, default: 'Editorial Team' },
  authorAvatar: { type: String, default: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80' },
  category: { type: String, default: 'Luxury Wellness' },
  image: { type: String, required: true },
  readTime: { type: String, default: '4 min read' },
  publishedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Blog', BlogSchema);
