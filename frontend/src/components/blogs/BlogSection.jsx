import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Clock, ArrowRight, X, Sparkles } from 'lucide-react';
import { useSystem } from '../../context/SystemContext';
import SectionHeading from '../common/SectionHeading';

export default function BlogSection() {
  const { blogs } = useSystem();
  const [selectedBlog, setSelectedBlog] = useState(null);

  return (
    <section id="blogs" className="py-24 relative bg-dark-900">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          subtitle="Editorial Journal"
          title="Haute Couture Beauty Insights"
          description="Dermatological research, French hair artistry guides, and luxury wellness philosophies."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {blogs.map((blog) => (
            <motion.div
              key={blog._id || blog.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              onClick={() => setSelectedBlog(blog)}
              className="glass-panel rounded-3xl overflow-hidden border border-gold-500/20 group cursor-pointer hover:border-gold-400/50 transition-all duration-500 flex flex-col sm:flex-row"
            >
              <div className="sm:w-2/5 h-56 sm:h-auto relative overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>

              <div className="sm:w-3/5 p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-[10px] font-mono text-gold-400 uppercase mb-2">
                    <Clock className="w-3 h-3" />
                    <span>{blog.readTime} • {blog.category}</span>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-slate-100 group-hover:text-gold-400 transition-colors mb-3 leading-snug">
                    {blog.title}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-2 font-light">
                    {blog.excerpt}
                  </p>
                </div>

                <div className="pt-4 flex items-center justify-between text-xs text-gold-400 font-bold uppercase tracking-wider">
                  <span>Read Journal Entry</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Reader Modal */}
      <AnimatePresence>
        {selectedBlog && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-900/80 backdrop-blur-xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-3xl bg-dark-800 border border-gold-500/30 rounded-3xl p-8 shadow-2xl max-h-[85vh] overflow-y-auto text-slate-100"
            >
              <button
                onClick={() => setSelectedBlog(null)}
                className="absolute top-6 right-6 p-2 rounded-full glass-panel text-slate-400 hover:text-gold-400"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-xs font-mono text-gold-400 uppercase mb-2">
                {selectedBlog.category} • By {selectedBlog.author}
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl font-bold uppercase gold-gradient-text mb-6">
                {selectedBlog.title}
              </h2>

              <img src={selectedBlog.image} alt={selectedBlog.title} className="w-full h-72 object-cover rounded-2xl mb-6 border border-gold-500/20" />

              <p className="text-sm text-slate-300 font-light leading-relaxed whitespace-pre-line">
                {selectedBlog.content}
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
