import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Sparkles, Check, ArrowRight, Zap } from 'lucide-react';
import { useSystem } from '../../context/SystemContext';
import SectionHeading from '../common/SectionHeading';

export default function AiRecommendation() {
  const { openBookingModal, services, config } = useSystem();

  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({
    goal: 'Radiance & Anti-Aging',
    type: 'Dehydrated / Dull Skin',
    duration: '60 - 90 Minutes',
    vibe: 'Ultra Red Carpet Glamour'
  });

  const [recommendation, setRecommendation] = useState(null);

  const questions = [
    {
      key: 'goal',
      title: 'What is your primary aesthetic goal today?',
      options: ['Radiance & Anti-Aging', 'Deep Scalp & Hair Repair', 'Couture Glamour & Makeup', 'Full Body Stress Detox']
    },
    {
      key: 'type',
      title: 'Identify your target concern:',
      options: ['Dehydrated / Dull Skin', 'Brassy or Damaged Hair', 'Special Event / Wedding Glam', 'Muscular Tension & Fatigue']
    },
    {
      key: 'duration',
      title: 'How much time do you wish to dedicate?',
      options: ['45 - 60 Minutes', '60 - 90 Minutes', '2 - 3 Hours VVIP Experience']
    }
  ];

  const handleSelectOption = (key, val) => {
    setAnswers(prev => ({ ...prev, [key]: val }));
    if (step < questions.length - 1) {
      setStep(prev => prev + 1);
    } else {
      generateAiRecommendation();
    }
  };

  const generateAiRecommendation = () => {
    // Dynamic matching algorithm based on quiz answers
    let matchedService = services[0] || { title: '24K Liquid Gold Radiance Facial', price: 320 };
    if (answers.goal.includes('Hair')) {
      matchedService = services.find(s => s.category === 'Hair Spa' || s.category === 'Hair Treatment') || services[0];
    } else if (answers.goal.includes('Glamour')) {
      matchedService = services.find(s => s.category === 'Bridal Makeup' || s.category === 'Nail Art') || services[1];
    } else if (answers.goal.includes('Body')) {
      matchedService = services.find(s => s.category === 'Massage') || services[2];
    }

    setRecommendation({
      matchScore: 99.4,
      service: matchedService,
      aiAnalysis: `Based on your diagnostic profile for ${answers.goal} and target concern (${answers.type}), our AI aesthetic matrix engineered this tailored treatment bundle.`
    });
  };

  return (
    <section id="ai-suite" className="py-24 relative overflow-hidden bg-dark-900">
      {/* Background Cyber Glowing Accents */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-gold-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <SectionHeading
          subtitle="AI Aesthetic Suite"
          title={`AI-Inspired ${config.businessType} Diagnostics`}
          description="Answer 3 rapid diagnostic questions to receive an AI-tailored luxury beauty package recommendation."
        />

        <div className="glass-panel rounded-3xl p-8 md:p-12 border border-gold-500/20 shadow-2xl relative">
          
          {!recommendation ? (
            <div>
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-gold-500/15">
                <div className="flex items-center gap-2 text-xs font-mono text-gold-400 uppercase">
                  <Cpu className="w-4 h-4 animate-pulse" />
                  <span>Diagnostic Step {step + 1} of {questions.length}</span>
                </div>
                <div className="text-xs text-slate-400 font-mono">
                  {Math.round(((step + 1) / questions.length) * 100)}% Analysis Complete
                </div>
              </div>

              <h3 className="font-serif text-2xl font-bold text-slate-100 mb-8 uppercase">
                {questions[step].title}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {questions[step].options.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => handleSelectOption(questions[step].key, opt)}
                    className="p-5 rounded-2xl glass-panel hover:border-gold-400 text-left text-sm font-medium text-slate-200 hover:text-gold-400 transition-all duration-300 flex items-center justify-between group"
                  >
                    <span>{opt}</span>
                    <ArrowRight className="w-4 h-4 text-gold-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-8 text-center md:text-left">
              
              <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-gold-500/15">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/10 text-gold-400 text-xs font-mono mb-2 border border-gold-500/30">
                    <Zap className="w-3.5 h-3.5" />
                    <span>AI MATCH SCORE: {recommendation.matchScore}%</span>
                  </div>
                  <h3 className="font-serif text-3xl font-bold uppercase gold-gradient-text">
                    {recommendation.service.title}
                  </h3>
                </div>

                <div className="text-center md:text-right">
                  <div className="text-xs text-slate-400 uppercase font-mono">Investment</div>
                  <div className="font-serif text-3xl font-bold text-gold-400">${recommendation.service.price}</div>
                </div>
              </div>

              <p className="text-sm text-slate-300 font-light leading-relaxed">
                {recommendation.aiAnalysis}
              </p>

              <div className="flex flex-wrap items-center gap-4 justify-center md:justify-start pt-4">
                <button
                  onClick={() => openBookingModal(recommendation.service)}
                  className="px-8 py-4 rounded-full gold-gradient-bg text-dark-900 font-bold text-xs uppercase tracking-widest shadow-[0_0_25px_rgba(212,175,55,0.4)] flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Reserve AI Match Package</span>
                </button>

                <button
                  onClick={() => { setRecommendation(null); setStep(0); }}
                  className="px-6 py-4 rounded-full glass-panel hover:border-gold-400 text-xs text-slate-300 uppercase"
                >
                  Recalibrate Quiz
                </button>
              </div>

            </motion.div>
          )}

        </div>
      </div>
    </section>
  );
}
