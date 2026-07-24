import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, ShieldCheck } from 'lucide-react';
import { useSystem } from '../../context/SystemContext';
import SectionHeading from '../common/SectionHeading';

export default function TestimonialsCarousel() {
  const { testimonials } = useSystem();

  return (
    <section className="py-24 relative bg-dark-900/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          subtitle="VVIP Endorsements"
          title="Loved by Royalty & Fashion Visionaries"
          description="Read authentic experiences from our global clientele across Paris, New York, and Dubai."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item) => (
            <motion.div
              key={item._id || item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-panel p-8 rounded-3xl border border-gold-500/20 relative flex flex-col justify-between"
            >
              <Quote className="w-10 h-10 text-gold-500/20 absolute top-6 right-6" />

              <div className="mb-6">
                <div className="flex items-center gap-1 mb-4 text-gold-400">
                  {[...Array(item.rating || 5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold-400" />
                  ))}
                </div>
                <p className="text-sm text-slate-300 font-light leading-relaxed italic">
                  "{item.comment}"
                </p>
              </div>

              <div className="flex items-center gap-4 pt-6 border-t border-gold-500/10">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover border border-gold-400"
                />
                <div>
                  <div className="text-sm font-bold text-slate-100 flex items-center gap-1">
                    <span>{item.name}</span>
                    <ShieldCheck className="w-4 h-4 text-gold-400" />
                  </div>
                  <div className="text-xs font-mono text-gold-400/80">{item.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
