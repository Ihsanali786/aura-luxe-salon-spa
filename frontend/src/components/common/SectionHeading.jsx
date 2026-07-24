import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function SectionHeading({ subtitle, title, description, align = 'center' }) {
  const isCenter = align === 'center';

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`mb-16 ${isCenter ? 'text-center max-w-3xl mx-auto' : 'text-left max-w-2xl'}`}
    >
      {subtitle && (
        <div className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-400 text-[11px] font-mono tracking-[0.2em] uppercase mb-4 ${isCenter ? 'justify-center' : ''}`}>
          <Sparkles className="w-3 h-3 animate-pulse" />
          <span>{subtitle}</span>
        </div>
      )}
      
      <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-slate-100 uppercase leading-tight">
        {title}
      </h2>

      <div className={`mt-4 h-0.5 w-16 bg-gradient-to-r from-gold-500 to-transparent ${isCenter ? 'mx-auto' : ''}`} />

      {description && (
        <p className="mt-4 text-sm md:text-base text-slate-400 font-light leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
