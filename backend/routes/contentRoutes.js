const express = require('express');
const router = express.Router();
const { 
  getExperts, 
  getGallery, 
  getBlogs, 
  getTestimonials, 
  getFaqs, 
  getMemberships 
} = require('../controllers/contentController');

router.get('/experts', getExperts);
router.get('/gallery', getGallery);
router.get('/blogs', getBlogs);
router.get('/testimonials', getTestimonials);
router.get('/faqs', getFaqs);
router.get('/memberships', getMemberships);

module.exports = router;
