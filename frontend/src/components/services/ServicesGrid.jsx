import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Sparkles } from 'lucide-react';
import { useSystem } from '../../context/SystemContext';
import SectionHeading from '../common/SectionHeading';
import ServiceCard from './ServiceCard';

export default function ServicesGrid() {
  const { services, config } = useSystem();
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Hair Spa', 'Facial', 'Nail Art', 'Bridal Makeup', 'Hair Treatment', 'Massage'];

  const filteredServices = services.filter((srv) => {
    const matchesCategory = activeCategory === 'All' || srv.category === activeCategory;
    const matchesSearch = srv.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          srv.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="services" className="py-24 relative bg-dark-900/50">
      <div className="max-w-7xl mx-auto px-6">
        
        <SectionHeading
          subtitle="Dynamic Service Catalog"
          title={`Haute Couture ${config.businessType} Offerings`}
          description="Explore our bespoke collection of clinical wellness rituals, diamond spa treatments, and artisanal hair artistry."
        />

        {/* Search & Category Filter Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-14">
          
          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-xs tracking-wider uppercase font-mono transition-all duration-300 whitespace-nowrap ${
                  activeCategory === cat
                    ? 'gold-gradient-bg text-dark-900 font-bold shadow-[0_0_20px_rgba(212,175,55,0.4)]'
                    : 'glass-panel text-slate-300 hover:text-gold-400 hover:border-gold-500/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-gold-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search rituals..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-dark-800/80 border border-gold-500/20 rounded-full pl-11 pr-4 py-2.5 text-xs text-slate-100 placeholder-slate-400 focus:outline-none focus:border-gold-400 transition-colors"
            />
          </div>
        </div>

        {/* Services Grid */}
        {filteredServices.length > 0 ? (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredServices.map((srv) => (
                <ServiceCard key={srv._id || srv.title} service={srv} />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="text-center py-20 glass-panel rounded-3xl border border-gold-500/20">
            <Sparkles className="w-10 h-10 text-gold-400 mx-auto mb-4 animate-bounce" />
            <h3 className="font-serif text-xl font-bold text-slate-200 uppercase">No Rituals Match Your Search</h3>
            <p className="text-xs text-slate-400 mt-2">Try adjusting your category filter or search keywords.</p>
          </div>
        )}

      </div>
    </section>
  );
}
