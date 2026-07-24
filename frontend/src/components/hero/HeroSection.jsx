import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Calendar, ArrowRight, ShieldCheck, Star, Award, Compass } from 'lucide-react';
import { useSystem } from '../../context/SystemContext';
import SalonModel3D from '../3d/SalonModel3D';

export default function HeroSection() {
  const { config, openBookingModal } = useSystem();

  const stats = [
    { label: 'Client Satisfaction', value: '4.98/5.0', icon: Star },
    { label: 'VVIP Transformations', value: '15,000+', icon: Award },
    { label: 'Master Artisans', value: '12+', icon: ShieldCheck },
  ];

  return (
    <section className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden">
      {/* Ambient Radial Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-amber-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Column: Copy & Actions */}
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col items-start"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-panel border border-gold-500/30 text-gold-400 text-xs font-mono tracking-[0.25em] uppercase mb-6 shadow-[0_0_20px_rgba(212,175,55,0.15)]">
            <Sparkles className="w-3.5 h-3.5 animate-spin-slow text-gold-400" />
            <span>HAUTE COUTURE AESTHETICS • {config.businessType} EDITION</span>
          </div>

          {/* Main Dynamic Headline */}
          <h1 className="font-serif text-4xl sm:text-6xl xl:text-7xl font-bold tracking-tight text-slate-100 uppercase leading-[1.08] mb-6">
            {config.heroHeadline || 'Haute Couture Beauty & Bespoke Wellness'}
          </h1>

          {/* Subheadline */}
          <p className="text-base sm:text-lg text-slate-300 font-light leading-relaxed mb-10 max-w-2xl">
            {config.heroSubheadline || 'Experience Dior-level aesthetic perfection, 3D interactive ambiance, and bespoke artisan transformations.'}
          </p>

          {/* CTA Button Group */}
          <div className="flex flex-wrap items-center gap-4 mb-14">
            <button
              onClick={() => openBookingModal()}
              className="group px-8 py-4 rounded-full font-semibold text-xs tracking-[0.2em] text-dark-900 uppercase gold-gradient-bg shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:shadow-[0_0_45px_rgba(212,175,55,0.7)] transition-all duration-300 flex items-center gap-3"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href="#services"
              className="px-8 py-4 rounded-full font-semibold text-xs tracking-[0.2em] text-slate-200 uppercase glass-panel hover:border-gold-400 hover:text-gold-400 transition-all duration-300 flex items-center gap-2"
            >
              <Compass className="w-4 h-4 text-gold-400" />
              <span>Explore Services</span>
            </a>

            <a
              href="#gallery"
              className="px-8 py-4 rounded-full font-semibold text-xs tracking-[0.2em] text-slate-400 hover:text-slate-200 transition-colors uppercase"
            >
              View Gallery
            </a>
          </div>

          {/* Statistics Bar */}
          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gold-500/15 w-full">
            {stats.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index}>
                  <div className="flex items-center gap-2 text-gold-400 mb-1">
                    <Icon className="w-4 h-4" />
                    <span className="font-serif text-xl sm:text-2xl font-bold text-slate-100">
                      {item.value}
                    </span>
                  </div>
                  <p className="text-[11px] font-mono tracking-wider text-slate-400 uppercase">
                    {item.label}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Right Column: 3D Interactive Model Visualizer */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 relative"
        >
          <div className="relative rounded-3xl p-1 bg-gradient-to-b from-gold-500/30 via-transparent to-gold-500/10 backdrop-blur-2xl border border-gold-500/20 shadow-2xl overflow-hidden">
            <SalonModel3D />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
