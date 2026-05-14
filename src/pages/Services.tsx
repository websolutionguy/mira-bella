import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Clock, Star, Info, ChevronRight, Scissors, Palette, Sparkles, Heart } from 'lucide-react';
import { SERVICES } from '../lib/constants';
import { GlassCard } from '../components/ui/GlassCard';
import { cn } from '../lib/utils';

const categories = ['All Services', 'Haircuts', 'Coloring', 'Styling', 'Treatment', 'Other'];

export default function Services() {
  const [activeCategory, setActiveCategory] = useState('All Services');

  const filteredServices = activeCategory === 'All Services' 
    ? SERVICES 
    : SERVICES.filter(s => s.id.toLowerCase().includes(activeCategory.toLowerCase()) || activeCategory === 'Styling' && (s.id === 'bridal' || s.id === 'makeup'));

  return (
    <div className="pt-32 space-y-32 pb-32">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-6 text-center space-y-6">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           className="space-y-4"
        >
          <span className="text-ash-gray font-modern tracking-[0.4em] uppercase text-[10px]">Transform Your Aesthetic</span>
          <h1 className="text-5xl md:text-7xl font-display italic text-white text-glow">Curated Services</h1>
          <p className="text-ash-gray max-w-xl mx-auto font-light leading-relaxed">
            From precision avant-garde cuts to the softest balayage, discover our suite of luxury beauty treatments.
          </p>
        </motion.div>

        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-3 pt-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-6 py-2 rounded-full text-[10px] font-modern uppercase tracking-widest transition-all border",
                activeCategory === cat 
                  ? "bg-white text-smoky-black border-white shadow-xl" 
                  : "bg-white/5 text-ash-gray border-white/10 hover:border-white/30"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {filteredServices.map((service, idx) => (
            <motion.div
              layout
              key={service.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
            >
              <GlassCard className="h-full group">
                <div className="grid grid-cols-1 sm:grid-cols-2 h-full">
                  <div className="relative h-64 sm:h-full overflow-hidden">
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-smoky-black/20 group-hover:bg-transparent transition-all" />
                  </div>
                  <div className="p-10 flex flex-col justify-between space-y-8">
                    <div className="space-y-4">
                      <div className="flex justify-between items-start">
                        <h3 className="text-2xl font-display italic">{service.title}</h3>
                        <div className="flex items-center gap-1 text-ash-gray">
                          <Clock size={12} />
                          <span className="text-[10px] font-modern uppercase tracking-widest">{service.duration}</span>
                        </div>
                      </div>
                      <p className="text-ash-gray text-sm font-light leading-relaxed">{service.description}</p>
                      
                      <ul className="space-y-2 pt-4">
                         {service.benefits.map((benefit, bIdx) => (
                           <li key={bIdx} className="flex items-center gap-3 text-[11px] text-white/80 font-light">
                             <div className="w-1 h-1 bg-ash-gray rounded-full" />
                             {benefit}
                           </li>
                         ))}
                      </ul>
                    </div>

                    <button 
                      onClick={() => window.dispatchEvent(new CustomEvent('open-booking'))}
                      className="w-full py-4 rounded-xl border border-white/10 text-[10px] font-modern uppercase tracking-widest flex items-center justify-center gap-3 group/btn hover:bg-white hover:text-smoky-black transition-all"
                    >
                      Book Consultation
                      <ChevronRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Consultation Section */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="relative glass-dark rounded-[3rem] p-12 md:p-24 overflow-hidden border-glow">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center overflow-visible">
             <div className="space-y-8 relative z-10">
                <span className="text-ash-gray font-modern tracking-[0.4em] uppercase text-[10px]">Personalized Advice</span>
                <h2 className="text-4xl md:text-5xl font-display italic">Not sure what you need?</h2>
                <p className="text-ash-gray font-light max-w-md">Our experts are happy to provide a complimentary assessment of your hair health and aesthetic goals.</p>
                <div className="flex flex-col gap-6">
                  {[
                    { icon: <Scissors size={18} />, text: 'Hair health diagnostics' },
                    { icon: <Palette size={18} />, text: 'Skin tone & color analysis' },
                    { icon: <Sparkles size={18} />, text: 'Event styling moodboards' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 group">
                      <div className="w-10 h-10 glass rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-smoky-black transition-all">
                        {item.icon}
                      </div>
                      <span className="text-sm font-light text-ash-gray">{item.text}</span>
                    </div>
                  ))}
                </div>
             </div>

             <div className="glass p-10 rounded-[2rem] space-y-6 relative z-10">
                <h4 className="text-xl font-display italic">Consult with an Artist</h4>
                <div className="space-y-4">
                   <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-modern uppercase tracking-widest text-ash-gray px-1">Occasion</label>
                        <select className="w-full glass-dark border border-white/10 rounded-xl px-4 py-3 text-xs focus:outline-none">
                           <option>General Care</option>
                           <option>Bridal</option>
                           <option>Photography</option>
                           <option>Graduation</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-modern uppercase tracking-widest text-ash-gray px-1">Goal</label>
                        <select className="w-full glass-dark border border-white/10 rounded-xl px-4 py-3 text-xs focus:outline-none">
                           <option>Full Transformation</option>
                           <option>Maintenance</option>
                           <option>Hair Repair</option>
                        </select>
                      </div>
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-modern uppercase tracking-widest text-ash-gray px-1">Describe desired look</label>
                      <textarea className="w-full glass-dark border border-white/10 rounded-xl px-4 py-3 text-xs focus:outline-none h-24 resize-none" placeholder="E.g. Ash blonde balayage with face framing highlights..." />
                   </div>
                   <button 
                     onClick={() => window.dispatchEvent(new CustomEvent('open-booking'))}
                     className="w-full bg-white text-smoky-black py-4 rounded-xl text-[10px] font-modern uppercase tracking-widest"
                   >
                     Submit Query
                   </button>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-6 space-y-16">
        <div className="text-center space-y-4">
           <h2 className="text-4xl font-display italic">Frequent Inquiries</h2>
           <p className="text-ash-gray font-light">Everything you need to know before your visit.</p>
        </div>

        <div className="space-y-4">
           {[
             { q: 'How far in advance should I book for bridal?', a: 'We recommend booking bridal consultations 4-6 months before your wedding date to ensure availability for your desired stylist.' },
             { q: 'What is your cancellation policy?', a: 'We require 24-hour notice for cancellations. Within 24 hours, a fee of 50% of the service may be applied.' },
             { q: 'Do you offer hair extension consultations?', a: 'Yes, we provide expert matching for various methods including tape-in and hand-tied wefts.' },
           ].map((faq, i) => (
             <div key={i} className="glass p-8 rounded-2xl space-y-4 border border-white/5">
                <h4 className="text-lg font-display italic text-white flex items-center justify-between">
                   {faq.q}
                   <Star size={16} className="text-ash-gray opacity-30" />
                </h4>
                <p className="text-sm text-ash-gray font-light leading-relaxed">{faq.a}</p>
             </div>
           ))}
        </div>
      </section>
    </div>
  );
}
