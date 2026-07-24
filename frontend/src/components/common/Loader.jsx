import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useSystem } from '../../context/SystemContext';

export default function Loader({ onComplete }) {
  const { config } = useSystem();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 400);
          return 100;
        }
        return prev + 5;
      });
    }, 40);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-dark-900 text-slate-100"
    >
      <div className="relative flex flex-col items-center">
        {/* Glowing Brand Ring */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="w-32 h-32 rounded-full border border-gold-500/20 border-t-gold-400 border-r-gold-500/60 shadow-[0_0_50px_rgba(212,175,55,0.15)] flex items-center justify-center"
        />
        
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <Sparkles className="w-8 h-8 text-gold-400 animate-pulse" />
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-8 text-center"
      >
        <h1 className="font-serif text-2xl tracking-[0.2em] font-bold gold-gradient-text uppercase">
          {config.businessName}
        </h1>
        <p className="text-xs tracking-[0.3em] text-slate-400 uppercase mt-2">
          {config.tagline || 'Haute Couture Aesthetics'}
        </p>
      </motion.div>

      {/* Progress Bar & Percentage */}
      <div className="mt-10 w-64">
        <div className="flex justify-between text-xs font-mono text-gold-400 mb-2">
          <span>INITIALIZING LUXURY EXPERIENCE</span>
          <span>{progress}%</span>
        </div>
        <div className="h-1 w-full bg-dark-700 rounded-full overflow-hidden p-0.5 border border-gold-500/10">
          <motion.div 
            className="h-full bg-gradient-to-r from-gold-600 via-gold-400 to-amber-200 rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </motion.div>
  );
}
