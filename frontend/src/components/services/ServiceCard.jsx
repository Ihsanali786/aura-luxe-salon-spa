import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Star, CheckCircle, Calendar, ArrowUpRight } from 'lucide-react';
import { useSystem } from '../../context/SystemContext';

export default function ServiceCard({ service }) {
  const { openBookingModal } = useSystem();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.4 }}
      className="group relative glass-panel rounded-3xl overflow-hidden flex flex-col justify-between border border-gold-500/15 hover:border-gold-400/50 hover:shadow-[0_0_30px_rgba(212,175,55,0.2)] transition-all duration-500"
    >
      <div>
        {/* Service Card Image */}
        <div className="relative h-64 overflow-hidden">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/40 to-transparent" />

          {/* Badge */}
          {service.badge && (
            <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-gold-500 text-dark-900 font-bold text-[10px] uppercase tracking-widest shadow-lg">
              {service.badge}
            </div>
          )}

          {/* Rating */}
          <div className="absolute top-4 right-4 px-3 py-1 rounded-full glass-panel text-gold-400 text-xs font-bold flex items-center gap-1 border border-gold-500/30">
            <Star className="w-3.5 h-3.5 fill-gold-400 text-gold-400" />
            <span>{service.rating || '5.0'}</span>
          </div>

          {/* Category Pill */}
          <div className="absolute bottom-4 left-4 text-xs font-mono text-gold-400 tracking-wider uppercase">
            {service.category}
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6">
          <div className="flex items-center gap-2 text-xs text-slate-400 font-mono mb-2">
            <Clock className="w-3.5 h-3.5 text-gold-400" />
            <span>{service.duration}</span>
          </div>

          <h3 className="font-serif text-xl font-bold text-slate-100 group-hover:text-gold-400 transition-colors mb-3 leading-snug">
            {service.title}
          </h3>

          <p className="text-xs text-slate-300 line-clamp-2 font-light leading-relaxed mb-6">
            {service.description}
          </p>

          {/* Features checklist */}
          {service.features && service.features.length > 0 && (
            <div className="space-y-2 mb-6 pt-4 border-t border-gold-500/10">
              {service.features.slice(0, 3).map((feat, idx) => (
                <div key={idx} className="flex items-center gap-2 text-[11px] text-slate-300">
                  <CheckCircle className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                  <span className="truncate">{feat}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Footer Price & Booking CTA */}
      <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-gold-500/10">
        <div>
          <div className="text-[10px] text-slate-400 uppercase tracking-widest font-mono">Investment</div>
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-2xl font-bold text-gold-400">${service.price}</span>
            {service.originalPrice && (
              <span className="text-xs text-slate-500 line-through">${service.originalPrice}</span>
            )}
          </div>
        </div>

        <button
          onClick={() => openBookingModal(service)}
          className="p-3.5 rounded-full gold-gradient-bg text-dark-900 hover:scale-110 shadow-[0_0_15px_rgba(212,175,55,0.3)] transition-all duration-300"
          title="Reserve Treatment"
        >
          <ArrowUpRight className="w-5 h-5 font-bold" />
        </button>
      </div>
    </motion.div>
  );
}
