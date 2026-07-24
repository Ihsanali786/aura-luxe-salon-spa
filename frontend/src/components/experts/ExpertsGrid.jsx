import React from 'react';
import { motion } from 'framer-motion';
import { Star, Award, Calendar } from 'lucide-react';
import { useSystem } from '../../context/SystemContext';
import SectionHeading from '../common/SectionHeading';

export default function ExpertsGrid() {
  const { experts, openBookingModal } = useSystem();

  return (
    <section id="experts" className="py-24 relative bg-dark-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          subtitle="Master Artisans"
          title="World-Class Aesthetic Directors"
          description="Meet our Paris and London trained aesthetic masters who sculpt bespoke transformations."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {experts.map((exp) => (
            <motion.div
              key={exp._id || exp.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="glass-panel rounded-3xl overflow-hidden border border-gold-500/20 group hover:border-gold-400/50 transition-all duration-500 flex flex-col justify-between"
            >
              <div>
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={exp.photo}
                    alt={exp.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-transparent" />
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full glass-panel text-gold-400 text-xs font-bold flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-gold-400" />
                    <span>{exp.rating}</span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="text-[10px] font-mono text-gold-400 uppercase tracking-widest mb-1">
                    {exp.experience}
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-slate-100 mb-1">
                    {exp.name}
                  </h3>
                  <div className="text-xs text-gold-400/80 font-medium mb-4">
                    {exp.title}
                  </div>
                  <p className="text-xs text-slate-400 font-light leading-relaxed mb-6">
                    {exp.bio}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 border-t border-gold-500/10">
                <button
                  onClick={() => openBookingModal(null)}
                  className="w-full py-3 rounded-full glass-panel hover:border-gold-400 text-slate-200 hover:text-gold-400 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
                >
                  <Calendar className="w-4 h-4 text-gold-400" />
                  <span>Reserve Specialist</span>
                </button>
              </div>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
