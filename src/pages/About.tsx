import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Award, Heart, ShieldCheck, Users, Star } from 'lucide-react';
import { BUSINESS_INFO } from '../lib/constants';

const values = [
  { 
    title: 'Personalized Beauty', 
    desc: 'Every face tells a story. We customize every cut and color to match your lifestyle and personality.',
    icon: <Star className="w-6 h-6" />
  },
  { 
    title: 'Artisan Expertise', 
    desc: 'Our stylists are continuously trained in the latest global techniques and sustainable beauty practices.',
    icon: <Award className="w-6 h-6" />
  },
  { 
    title: 'Sanitized Serenity', 
    desc: 'Experience luxury in a meticulously clean environment where your safety is as paramount as your style.',
    icon: <ShieldCheck className="w-6 h-6" />
  },
  { 
    title: 'Customer-First', 
    desc: 'We build long-term relationships through transparent consultation and world-class care.',
    icon: <Heart className="w-6 h-6" />
  }
];

export default function About() {
  return (
    <div className="pt-32 space-y-32 pb-32 overflow-hidden">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <span className="text-ash-gray font-modern tracking-[0.4em] uppercase text-[10px]">The Mira Bella Story</span>
          <h1 className="text-5xl md:text-7xl font-display italic text-white text-glow">Elegance Defined <br />in Every Detail.</h1>
          <p className="text-ash-gray leading-relaxed font-light text-lg">
            Mira Bella Salon is more than just a beauty destination; it's a professional sanctuary focused on personalized care and premium experiences for both women and men in Tracy, California.
          </p>
          <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/10">
            <div>
              <div className="text-3xl font-display italic mb-1">15+</div>
              <div className="text-[10px] font-modern uppercase tracking-widest text-ash-gray">Years Experience</div>
            </div>
            <div>
              <div className="text-3xl font-display italic mb-1">5000+</div>
              <div className="text-[10px] font-modern uppercase tracking-widest text-ash-gray">Transformations</div>
            </div>
          </div>
        </motion.div>
        
        <div className="relative">
          <div className="aspect-[4/5] rounded-[3rem] overflow-hidden glass p-4">
            <img 
              src="https://images.unsplash.com/photo-1556760544-74068565f05c?auto=format&fit=crop&q=80&w=1000" 
              alt="Salon Life" 
              className="w-full h-full object-cover rounded-[2.5rem]"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-10 -right-10 w-48 h-48 glass rounded-3xl p-6 flex items-center justify-center text-center hidden md:flex">
             <div className="font-display italic text-xl">Est. 2011 <br /><span className="text-xs font-modern uppercase tracking-widest text-ash-gray">Family Owned</span></div>
          </div>
        </div>
      </section>

      {/* Philosophy Area */}
      <section className="bg-matte-black py-32 px-6">
        <div className="max-w-7xl mx-auto space-y-20">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-display italic">Our Philosophy</h2>
            <p className="text-ash-gray max-w-2xl mx-auto font-light">We believe that beauty is an alchemy of inner confidence and external excellence. Our mission is to provide you with the tools to express your truest self.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass p-8 rounded-3xl space-y-6 flex flex-col hover:border-white/20 transition-all group"
              >
                <div className="w-12 h-12 glass rounded-full flex items-center justify-center text-ash-gray group-hover:text-white transition-colors">
                  {v.icon}
                </div>
                <h3 className="text-xl font-display italic">{v.title}</h3>
                <p className="text-sm text-ash-gray font-light leading-relaxed flex-grow">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-32 items-center">
        <div className="space-y-12 order-2 lg:order-1">
          <div className="space-y-6">
            <h3 className="text-3xl font-display italic flex items-center gap-4">
               <span className="w-8 h-[1px] bg-white opacity-20" />
               Our Mission
            </h3>
            <p className="text-ash-gray font-light leading-relaxed italic">
              "To elevate the salon experience by blending modern artistry with sustainable practices, ensuring every guest leaves feeling renewed, confident, and celebrated."
            </p>
          </div>
          <div className="space-y-6">
            <h3 className="text-3xl font-display italic flex items-center gap-4">
               <span className="w-8 h-[1px] bg-white opacity-20" />
               Our Vision
            </h3>
            <p className="text-ash-gray font-light leading-relaxed italic">
              "To be the lighthouse of beauty and professional excellence in Northern California, fostering a community of stylists and clients who value artisanal care over generic trends."
            </p>
          </div>
        </div>

        <div className="aspect-video lg:aspect-[4/5] rounded-[3rem] overflow-hidden glass p-4 order-1 lg:order-2">
           <img 
             src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=1000" 
             alt="Styling" 
             className="w-full h-full object-cover rounded-[2.5rem]"
             referrerPolicy="no-referrer"
           />
        </div>
      </section>

      {/* Team CTA */}
      <section className="max-w-7xl mx-auto px-6 text-center">
        <div className="glass-card p-20 rounded-[3rem] space-y-8">
           <Users className="mx-auto text-ash-gray mb-6" size={48} />
           <h2 className="text-4xl md:text-5xl font-display italic">Led by Professionals</h2>
           <p className="text-ash-gray max-w-xl mx-auto font-light leading-relaxed">
             Our team consists of certified master stylists, color specialists, and beauty experts who are passionate about their craft.
           </p>
           <button 
             onClick={() => window.dispatchEvent(new CustomEvent('open-booking'))}
             className="bg-white text-smoky-black px-12 py-5 rounded-full font-modern uppercase tracking-widest text-xs hover:bg-soft-silver transition-all duration-300 shadow-2xl"
           >
             Book a Consultation
           </button>
        </div>
      </section>
    </div>
  );
}
