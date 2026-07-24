import React from 'react';
import Navbar from '../components/common/Navbar';
import HeroSection from '../components/hero/HeroSection';
import ServicesGrid from '../components/services/ServicesGrid';
import BeforeAfterGallery from '../components/gallery/BeforeAfterGallery';
import AiRecommendation from '../components/ai/AiRecommendation';
import PricingCalculator from '../components/calculator/PricingCalculator';
import ExpertsGrid from '../components/experts/ExpertsGrid';
import MembershipPlans from '../components/memberships/MembershipPlans';
import TestimonialsCarousel from '../components/testimonials/TestimonialsCarousel';
import BlogSection from '../components/blogs/BlogSection';
import FaqAccordion from '../components/faq/FaqAccordion';
import ContactSection from '../components/contact/ContactSection';
import Footer from '../components/common/Footer';
import BookingModal from '../components/booking/BookingModal';

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-dark-900 text-slate-100 selection:bg-gold-500/30 selection:text-gold-400">
      <Navbar />
      <main>
        <HeroSection />
        <ServicesGrid />
        <BeforeAfterGallery />
        <AiRecommendation />
        <PricingCalculator />
        <ExpertsGrid />
        <MembershipPlans />
        <TestimonialsCarousel />
        <BlogSection />
        <FaqAccordion />
        <ContactSection />
      </main>
      <Footer />
      <BookingModal />
    </div>
  );
}
