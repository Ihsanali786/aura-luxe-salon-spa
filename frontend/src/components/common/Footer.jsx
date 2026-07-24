import React from 'react';
import { Sparkles, Shield, Heart } from 'lucide-react';
import { useSystem } from '../../context/SystemContext';

export default function Footer() {
  const { config } = useSystem();

  return (
    <footer className="bg-dark-900 border-t border-gold-500/15 pt-16 pb-12 text-slate-400">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
        
        {/* Brand Column */}
        <div className="md:col-span-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border border-gold-500/40 flex items-center justify-center bg-gold-500/10">
              <Sparkles className="w-5 h-5 text-gold-400" />
            </div>
            <div>
              <span className="font-serif text-lg font-bold tracking-widest gold-gradient-text block uppercase">
                {config.businessName}
              </span>
              <span className="text-[10px] tracking-[0.25em] text-slate-400 uppercase block font-sans">
                {config.businessType} Collection
              </span>
            </div>
          </div>
          <p className="text-xs font-light text-slate-400 max-w-sm leading-relaxed">
            {config.tagline || 'Where Timeless Elegance Meets Modern Luxury Craftsmanship.'} Engineered with 3D canvas visuals, dynamic MongoDB APIs, and Dior-grade aesthetics.
          </p>
          <div className="flex items-center gap-2 text-[11px] font-mono text-emerald-400 pt-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>Operational Node: MongoDB • Live REST API Engine</span>
          </div>
        </div>

        {/* Navigation Column */}
        <div className="md:col-span-3 space-y-3">
          <h4 className="font-serif text-xs font-bold text-slate-200 uppercase tracking-widest text-gold-400">
            Navigation Suite
          </h4>
          <ul className="space-y-2 text-xs font-mono">
            <li><a href="#services" className="hover:text-gold-400 transition-colors">Haute Services</a></li>
            <li><a href="#gallery" className="hover:text-gold-400 transition-colors">Before & After Gallery</a></li>
            <li><a href="#ai-suite" className="hover:text-gold-400 transition-colors">AI Aesthetic Quiz</a></li>
            <li><a href="#calculator" className="hover:text-gold-400 transition-colors">Price Estimator</a></li>
            <li><a href="#memberships" className="hover:text-gold-400 transition-colors">VVIP Memberships</a></li>
          </ul>
        </div>

        {/* Legal & Hidden Admin Column */}
        <div className="md:col-span-4 space-y-3">
          <h4 className="font-serif text-xs font-bold text-slate-200 uppercase tracking-widest text-gold-400">
            Management & Security
          </h4>
          <p className="text-xs font-light text-slate-400">
            Hidden Administrative Portal for JWT Authentication, dynamic service CRUD, and Client Change Request profile switching.
          </p>
          <a
            href="/admin/login"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-gold-500/30 text-gold-400 text-xs font-mono hover:bg-gold-500/10 transition-colors"
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Admin Portal Route (/admin/login)</span>
          </a>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 border-t border-gold-500/10 pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-slate-500">
        <div>
          © 2026 {config.businessName}. All Rights Reserved.
        </div>
        <div className="flex items-center gap-1 mt-2 sm:mt-0">
          <span>Crafted with</span>
          <Heart className="w-3 h-3 text-red-500 fill-red-500" />
          <span>for International UI/UX Excellence</span>
        </div>
      </div>
    </footer>
  );
}
