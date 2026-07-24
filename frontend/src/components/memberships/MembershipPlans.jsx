import React from 'react';
import { motion } from 'framer-motion';
import { Crown, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';
import { useSystem } from '../../context/SystemContext';
import SectionHeading from '../common/SectionHeading';

export default function MembershipPlans() {
  const { memberships, openBookingModal } = useSystem();

  return (
    <section id="memberships" className="py-24 relative bg-dark-900">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          subtitle="Privilege Club"
          title="Royal Membership Suites"
          description="Unlock unlimited priority access, complimentary 24K gold rituals, and private penthouse concierge services."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {memberships.map((plan) => (
            <motion.div
              key={plan._id || plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className={`relative glass-panel rounded-3xl p-8 border flex flex-col justify-between transition-all duration-500 ${
                plan.highlight
                  ? 'border-gold-400 shadow-[0_0_40px_rgba(212,175,55,0.25)] bg-gradient-to-b from-gold-500/10 via-dark-800/80 to-dark-900'
                  : 'border-gold-500/20 hover:border-gold-500/40'
              }`}
            >
              {plan.badgeText && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full gold-gradient-bg text-dark-900 font-bold text-[10px] uppercase tracking-widest shadow-lg">
                  {plan.badgeText}
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono text-gold-400 uppercase tracking-widest">
                    {plan.discountPercent}% OFF ADD-ONS
                  </span>
                  <Crown className={`w-5 h-5 ${plan.highlight ? 'text-gold-400' : 'text-slate-500'}`} />
                </div>

                <h3 className="font-serif text-2xl font-bold text-slate-100 mb-4">
                  {plan.name}
                </h3>

                <div className="flex items-baseline gap-1 mb-8">
                  <span className="font-serif text-4xl font-bold gold-gradient-text">${plan.price}</span>
                  <span className="text-xs text-slate-400 font-mono">/ {plan.period}</span>
                </div>

                <div className="space-y-3 mb-8 pt-6 border-t border-gold-500/15">
                  {plan.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-xs text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => openBookingModal(null)}
                className={`w-full py-4 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 ${
                  plan.highlight
                    ? 'gold-gradient-bg text-dark-900 shadow-[0_0_20px_rgba(212,175,55,0.4)]'
                    : 'glass-panel hover:border-gold-400 text-slate-200 hover:text-gold-400'
                }`}
              >
                <span>Enroll in Privilege Pass</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
