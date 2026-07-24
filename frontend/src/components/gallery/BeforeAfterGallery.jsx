import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, SlidersHorizontal } from 'lucide-react';
import { useSystem } from '../../context/SystemContext';
import SectionHeading from '../common/SectionHeading';

export default function BeforeAfterGallery() {
  const { gallery, config } = useSystem();
  const [sliderPositions, setSliderPositions] = useState({});

  const handleSliderChange = (id, val) => {
    setSliderPositions(prev => ({ ...prev, [id]: val }));
  };

  return (
    <section id="gallery" className="py-24 relative bg-dark-900">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          subtitle="Artisan Transformations"
          title="Interactive Before & After Gallery"
          description="Drag the interactive slider on any showcase item to reveal the miraculous aesthetic transformation."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {gallery.map((item) => {
            const pos = sliderPositions[item._id] !== undefined ? sliderPositions[item._id] : 50;

            return (
              <motion.div
                key={item._id || item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="glass-panel rounded-3xl overflow-hidden border border-gold-500/20 shadow-2xl flex flex-col justify-between"
              >
                {/* Interactive Slider Container */}
                <div className="relative h-80 overflow-hidden select-none">
                  
                  {/* After Image (Background) */}
                  <img
                    src={item.afterImage}
                    alt={`${item.title} After`}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-gold-500 text-dark-900 font-bold text-[10px] uppercase tracking-wider shadow-lg">
                    AFTER RITUAL
                  </div>

                  {/* Before Image (Clipped Overlay) */}
                  <div
                    className="absolute inset-0 overflow-hidden"
                    style={{ width: `${pos}%` }}
                  >
                    <img
                      src={item.beforeImage}
                      alt={`${item.title} Before`}
                      className="absolute inset-0 w-full h-full object-cover max-w-none"
                      style={{ width: '100%', height: '100%' }}
                    />
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-dark-900/80 text-slate-300 font-bold text-[10px] uppercase tracking-wider border border-slate-700">
                      BEFORE
                    </div>
                  </div>

                  {/* Divider Line & Handle */}
                  <div
                    className="absolute top-0 bottom-0 w-1 bg-gold-400 cursor-ew-resize"
                    style={{ left: `${pos}%` }}
                  >
                    <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full gold-gradient-bg text-dark-900 flex items-center justify-center shadow-lg border border-white/50">
                      <SlidersHorizontal className="w-4 h-4" />
                    </div>
                  </div>

                  {/* HTML Range Input Overlay */}
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={pos}
                    onChange={(e) => handleSliderChange(item._id, Number(e.target.value))}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
                  />
                </div>

                {/* Content Details */}
                <div className="p-6">
                  <div className="text-[10px] font-mono text-gold-400 tracking-wider uppercase mb-1">
                    {item.category} • By {item.expertName}
                  </div>
                  <h3 className="font-serif text-lg font-bold text-slate-100 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-400 font-light line-clamp-2">
                    {item.description}
                  </p>
                </div>

              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
