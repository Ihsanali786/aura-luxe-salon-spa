import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, Check, Plus, Sparkles, ShoppingBag } from 'lucide-react';
import { useSystem } from '../../context/SystemContext';
import SectionHeading from '../common/SectionHeading';

export default function PricingCalculator() {
  const { services, openBookingModal, config } = useSystem();

  const [selectedServices, setSelectedServices] = useState([]);
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [membershipDiscount, setMembershipDiscount] = useState(0); // 0%, 15%, 25%, 35%

  const addons = [
    { title: '24K Gold Leaf Collagen Mask', price: 65 },
    { title: 'Scalp Micro-Circulation Steam', price: 45 },
    { title: 'Private Champagne & Caviar Tray', price: 95 },
    { title: 'Cryo-Sculpting Facial Globe Therapy', price: 55 },
    { title: 'Paraffin Wax Rose Hydration', price: 35 }
  ];

  const toggleServiceSelect = (title, price) => {
    setSelectedServices(prev => {
      const exists = prev.find(s => s.title === title);
      if (exists) return prev.filter(s => s.title !== title);
      return [...prev, { title, price }];
    });
  };

  const toggleAddonSelect = (title, price) => {
    setSelectedAddons(prev => {
      const exists = prev.find(a => a.title === title);
      if (exists) return prev.filter(a => a.title !== title);
      return [...prev, { title, price }];
    });
  };

  const rawTotal = selectedServices.reduce((acc, curr) => acc + curr.price, 0) +
                   selectedAddons.reduce((acc, curr) => acc + curr.price, 0);

  const discountAmount = Math.round(rawTotal * (membershipDiscount / 100));
  const grandTotal = Math.max(0, rawTotal - discountAmount);

  return (
    <section id="calculator" className="py-24 relative bg-dark-900/40">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          subtitle="Dynamic Pricing Calculator"
          title="Interactive Investment Estimator"
          description="Build your customized luxury package by selecting treatments, add-on rituals, and membership privileges."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Selection Area */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Service Rituals Selection */}
            <div className="glass-panel p-6 rounded-3xl border border-gold-500/20">
              <h3 className="font-serif text-lg font-bold text-slate-100 uppercase mb-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-gold-400" />
                <span>1. Select Rituals & Treatments</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {services.map((srv) => {
                  const isSelected = selectedServices.some(s => s.title === srv.title);
                  return (
                    <div
                      key={srv._id || srv.title}
                      onClick={() => toggleServiceSelect(srv.title, srv.price)}
                      className={`p-4 rounded-2xl border cursor-pointer transition-all duration-300 flex items-center justify-between ${
                        isSelected
                          ? 'border-gold-400 bg-gold-500/10 shadow-[0_0_15px_rgba(212,175,55,0.2)]'
                          : 'border-gold-500/10 bg-dark-800/40 hover:border-gold-500/30'
                      }`}
                    >
                      <div>
                        <div className="text-xs font-bold text-slate-200">{srv.title}</div>
                        <div className="text-[11px] font-mono text-gold-400">${srv.price}</div>
                      </div>
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                        isSelected ? 'border-gold-400 bg-gold-400 text-dark-900' : 'border-gold-500/30'
                      }`}>
                        {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Add-on Enhancements */}
            <div className="glass-panel p-6 rounded-3xl border border-gold-500/20">
              <h3 className="font-serif text-lg font-bold text-slate-100 uppercase mb-4 flex items-center gap-2">
                <Plus className="w-4 h-4 text-gold-400" />
                <span>2. Select Luxury Enhancements</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {addons.map((add) => {
                  const isSelected = selectedAddons.some(a => a.title === add.title);
                  return (
                    <div
                      key={add.title}
                      onClick={() => toggleAddonSelect(add.title, add.price)}
                      className={`p-4 rounded-2xl border cursor-pointer transition-all duration-300 flex items-center justify-between ${
                        isSelected
                          ? 'border-gold-400 bg-gold-500/10'
                          : 'border-gold-500/10 bg-dark-800/40 hover:border-gold-500/30'
                      }`}
                    >
                      <div>
                        <div className="text-xs font-medium text-slate-200">{add.title}</div>
                        <div className="text-[11px] font-mono text-gold-400">+ ${add.price}</div>
                      </div>
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                        isSelected ? 'border-gold-400 bg-gold-400 text-dark-900' : 'border-gold-500/30'
                      }`}>
                        {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Membership Tier Toggle */}
            <div className="glass-panel p-6 rounded-3xl border border-gold-500/20">
              <h3 className="font-serif text-lg font-bold text-slate-100 uppercase mb-4">
                3. Apply Membership Tier Privilege
              </h3>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { label: 'Guest (0%)', val: 0 },
                  { label: 'Gold (15%)', val: 15 },
                  { label: 'Platinum (25%)', val: 25 },
                  { label: 'Royal (35%)', val: 35 },
                ].map(tier => (
                  <button
                    key={tier.val}
                    onClick={() => setMembershipDiscount(tier.val)}
                    className={`py-2.5 rounded-xl text-xs font-mono transition-all ${
                      membershipDiscount === tier.val
                        ? 'gold-gradient-bg text-dark-900 font-bold'
                        : 'bg-dark-800 text-slate-300 border border-gold-500/15 hover:border-gold-400'
                    }`}
                  >
                    {tier.label}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Right Estimate Summary Panel */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 glass-panel p-8 rounded-3xl border border-gold-500/30 shadow-2xl flex flex-col justify-between h-[500px]">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-gold-500/15 mb-6">
                  <span className="font-serif text-xl font-bold uppercase gold-gradient-text">Package Summary</span>
                  <Calculator className="w-5 h-5 text-gold-400" />
                </div>

                <div className="space-y-3 mb-6 max-h-44 overflow-y-auto pr-1">
                  {selectedServices.map(s => (
                    <div key={s.title} className="flex justify-between text-xs text-slate-300">
                      <span className="truncate max-w-[180px]">{s.title}</span>
                      <span className="font-mono text-gold-400">${s.price}</span>
                    </div>
                  ))}
                  {selectedAddons.map(a => (
                    <div key={a.title} className="flex justify-between text-xs text-slate-400">
                      <span className="truncate max-w-[180px]">+ {a.title}</span>
                      <span className="font-mono text-gold-400">${a.price}</span>
                    </div>
                  ))}
                  {selectedServices.length === 0 && selectedAddons.length === 0 && (
                    <div className="text-xs text-slate-500 italic">Select rituals to calculate estimate...</div>
                  )}
                </div>
              </div>

              <div className="pt-4 border-t border-gold-500/15 space-y-3">
                <div className="flex justify-between text-xs text-slate-400 font-mono">
                  <span>Gross Investment:</span>
                  <span>${rawTotal}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-xs text-emerald-400 font-mono">
                    <span>Membership Savings ({membershipDiscount}%):</span>
                    <span>- ${discountAmount}</span>
                  </div>
                )}
                <div className="flex justify-between items-baseline pt-2">
                  <span className="font-serif text-lg font-bold text-slate-100 uppercase">Estimated Total:</span>
                  <span className="font-serif text-3xl font-bold gold-gradient-text">${grandTotal}</span>
                </div>

                <button
                  onClick={() => openBookingModal(selectedServices[0] || null)}
                  disabled={rawTotal === 0}
                  className={`w-full py-4 rounded-full font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 mt-4 transition-all duration-300 ${
                    rawTotal > 0
                      ? 'gold-gradient-bg text-dark-900 shadow-[0_0_25px_rgba(212,175,55,0.4)] hover:scale-105'
                      : 'bg-dark-700 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Reserve Bundle Now</span>
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
