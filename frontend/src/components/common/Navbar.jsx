import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom'; // Note: react-router-dom
import { Sparkles, Calendar, Menu, X, Shield, PhoneCall } from 'lucide-react';
import { useSystem } from '../../context/SystemContext';
import { useAuth } from '../../context/AuthContext';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const { config, openBookingModal } = useSystem();
  const { isAdmin } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'AI Suite', href: '#ai-suite' },
    { name: 'Calculator', href: '#calculator' },
    { name: 'Artisans', href: '#experts' },
    { name: 'VVIP Membership', href: '#memberships' },
    { name: 'Editorial', href: '#blogs' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
      scrolled ? 'py-3 bg-dark-900/80 backdrop-blur-xl border-b border-gold-500/15 shadow-2xl' : 'py-6 bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full border border-gold-500/40 flex items-center justify-center bg-gold-500/10 group-hover:scale-110 transition-transform duration-300 shadow-[0_0_15px_rgba(212,175,55,0.2)]">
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
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs uppercase tracking-widest text-slate-300 hover:text-gold-400 transition-colors duration-300 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-gold-400 hover:after:w-full after:transition-all after:duration-300"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right Utility Action Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <ThemeToggle />

          {/* Hidden Admin Portal Link */}
          <a
            href="/admin/login"
            className="p-2.5 rounded-full glass-panel hover:border-gold-400 text-slate-300 hover:text-gold-400 transition-all duration-300"
            title="Admin Login Portal (/admin/login)"
          >
            <Shield className="w-4 h-4" />
          </a>

          {/* Primary CTA Reserve Appointment Button */}
          <button
            onClick={() => openBookingModal()}
            className="relative group px-6 py-2.5 rounded-full overflow-hidden font-medium text-xs tracking-wider text-dark-900 uppercase gold-gradient-bg shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(212,175,55,0.6)] transition-all duration-300"
          >
            <span className="relative z-10 flex items-center gap-2 font-bold">
              <Calendar className="w-4 h-4" />
              Book Appointment
            </span>
            <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          </button>
        </div>

        {/* Mobile Menu Hamburger Button */}
        <div className="flex md:hidden items-center gap-3">
          <ThemeToggle />
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-gold-400 hover:bg-gold-500/10 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-panel border-b border-gold-500/20 px-6 py-6 flex flex-col gap-4 animate-fadeIn">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium tracking-wider text-slate-200 hover:text-gold-400 py-1"
            >
              {link.name}
            </a>
          ))}
          <a
            href="/admin/login"
            className="flex items-center gap-2 text-sm text-gold-400 py-2 border-t border-gold-500/10"
          >
            <Shield className="w-4 h-4" /> Admin Login Portal
          </a>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              openBookingModal();
            }}
            className="w-full py-3 rounded-full text-center text-xs font-bold uppercase gold-gradient-bg text-dark-900 mt-2"
          >
            Book VVIP Reservation
          </button>
        </div>
      )}
    </header>
  );
}
