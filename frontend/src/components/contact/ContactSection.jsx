import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, Sparkles, CheckCircle2 } from 'lucide-react';
import { useSystem } from '../../context/SystemContext';
import SectionHeading from '../common/SectionHeading';

export default function ContactSection() {
  const { config } = useSystem();

  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setContactForm({ name: '', email: '', message: '' });
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    setNewsletterSubscribed(true);
    setTimeout(() => setNewsletterSubscribed(false), 5000);
    setNewsletterEmail('');
  };

  return (
    <section id="contact" className="py-24 relative bg-dark-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionHeading
          subtitle="Concierge & Location"
          title="Connect with Our Luxury Suite"
          description="Visit our flagship location on Park Avenue or dispatch an inquiry to our VVIP concierge team."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          
          {/* Location & Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-panel p-8 rounded-3xl border border-gold-500/20 space-y-6">
              <h3 className="font-serif text-xl font-bold uppercase gold-gradient-text">
                Flagship Penthouse
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-full bg-gold-500/10 text-gold-400 border border-gold-500/30">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-gold-400 uppercase">Address</div>
                    <div className="text-sm text-slate-200">{config.address}</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-full bg-gold-500/10 text-gold-400 border border-gold-500/30">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-gold-400 uppercase">Direct Line</div>
                    <div className="text-sm text-slate-200">{config.phone}</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-full bg-gold-500/10 text-gold-400 border border-gold-500/30">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-gold-400 uppercase">VVIP Concierge</div>
                    <div className="text-sm text-slate-200">{config.email}</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-full bg-gold-500/10 text-gold-400 border border-gold-500/30">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-gold-400 uppercase">Operating Hours</div>
                    <div className="text-sm text-slate-200">Mon - Sun: 08:00 AM - 09:00 PM EST</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Luxury Map Visual Representation */}
            <div className="relative h-60 rounded-3xl overflow-hidden glass-panel border border-gold-500/20 p-2">
              <div className="w-full h-full bg-dark-800 rounded-2xl flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:16px_16px] opacity-20" />
                <div className="relative z-10 text-center p-4">
                  <div className="w-10 h-10 rounded-full gold-gradient-bg text-dark-900 mx-auto flex items-center justify-center mb-2 shadow-[0_0_20px_#D4AF37]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <span className="font-serif text-sm font-bold text-slate-100 uppercase block">Manhattan Penthouse Suite</span>
                  <span className="text-[10px] font-mono text-gold-400">740 Park Avenue • Valet Parking Provided</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-8 md:p-10 rounded-3xl border border-gold-500/20">
              <h3 className="font-serif text-2xl font-bold uppercase gold-gradient-text mb-6">
                Send VVIP Inquiry
              </h3>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-gold-500/10 border border-gold-400 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-gold-400 mx-auto animate-bounce" />
                  <h4 className="font-serif text-xl font-bold text-gold-400">Message Dispatched</h4>
                  <p className="text-xs text-slate-300">Our chief concierge will respond to your request within 2 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-6">
                  <div>
                    <label className="block text-xs font-mono text-gold-400 uppercase mb-2">Your Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Duchess Victoria"
                      value={contactForm.name}
                      onChange={(e) => setContactForm(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full bg-dark-800 border border-gold-500/20 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-gold-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-gold-400 uppercase mb-2">Direct Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="victoria@vance.com"
                      value={contactForm.email}
                      onChange={(e) => setContactForm(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full bg-dark-800 border border-gold-500/20 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-gold-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-gold-400 uppercase mb-2">Message or Custom Requirements</label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Inquire about private party reservations, celebrity hair styling, or corporate VIP accounts..."
                      value={contactForm.message}
                      onChange={(e) => setContactForm(prev => ({ ...prev, message: e.target.value }))}
                      className="w-full bg-dark-800 border border-gold-500/20 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-gold-400"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-full gold-gradient-bg text-dark-900 font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(212,175,55,0.4)]"
                  >
                    <Send className="w-4 h-4" />
                    <span>Dispatch Inquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

        {/* Newsletter Subscription Banner */}
        <div className="glass-panel rounded-3xl p-8 md:p-12 border border-gold-500/30 text-center relative overflow-hidden bg-gradient-to-r from-gold-500/10 via-dark-800 to-gold-500/10">
          <Sparkles className="w-8 h-8 text-gold-400 mx-auto mb-4 animate-spin-slow" />
          <h3 className="font-serif text-2xl md:text-3xl font-bold uppercase gold-gradient-text mb-2">
            Subscribe to Private Luxury Gazette
          </h3>
          <p className="text-xs md:text-sm text-slate-300 font-light max-w-xl mx-auto mb-8">
            Receive exclusive seasonal invitation passes, private salon trunk show announcements, and dermatological breakthroughs.
          </p>

          {newsletterSubscribed ? (
            <div className="text-xs text-gold-400 font-mono font-bold">
              ✓ Welcome to the AURA VVIP Gazette Circle.
            </div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                required
                placeholder="Enter your email address..."
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="flex-1 bg-dark-900 border border-gold-500/30 rounded-full px-6 py-3 text-xs text-slate-100 focus:outline-none focus:border-gold-400"
              />
              <button
                type="submit"
                className="px-8 py-3 rounded-full gold-gradient-bg text-dark-900 font-bold text-xs uppercase tracking-wider shrink-0"
              >
                Join Circle
              </button>
            </form>
          )}
        </div>

      </div>
    </section>
  );
}
