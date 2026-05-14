import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Star, Quote, Scissors, Sparkles, Heart, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SERVICES, BUSINESS_INFO } from '../lib/constants';
import { GlassCard } from '../components/ui/GlassCard';

export default function Home() {
  return (
    <div className="space-y-32 pb-32">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden px-6">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://plus.unsplash.com/premium_photo-1661432797677-f78c6bb3fbb5?q=80&w=2000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
            alt="Salon Interior" 
            className="w-full h-full object-cover opacity-30"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-smoky-black/60 via-transparent to-smoky-black" />
        </div>

        <div className="relative z-10 max-w-5xl text-center space-y-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <span className="text-ash-gray font-modern tracking-[0.6em] uppercase text-xs">A Premier Beauty Destination</span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display italic text-white text-glow leading-[1.1]">
              Luxury Hair & Beauty <br className="hidden md:block" />
              Experience <span className="text-ash-gray">in Tracy</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-ash-gray text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-sans font-light"
          >
            Professional beauty, hair styling, makeup, and personalized salon care for those who demand excellence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <button 
              onClick={() => window.dispatchEvent(new CustomEvent('open-booking'))}
              className="w-full sm:w-auto bg-white text-smoky-black px-12 py-5 rounded-full font-modern uppercase tracking-widest text-xs hover:bg-soft-silver transition-all duration-300 shadow-2xl"
            >
              Book Appointment
            </button>
            <a 
              href={BUSINESS_INFO.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto glass px-12 py-5 rounded-full font-modern uppercase tracking-widest text-xs hover:bg-white hover:text-smoky-black transition-all duration-300 flex items-center justify-center gap-2"
            >
              WhatsApp Consultation
            </a>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30"
        >
          <span className="text-[8px] uppercase tracking-widest font-modern">Discover</span>
          <div className="w-[1px] h-12 bg-white" />
        </motion.div>
      </section>

      {/* Stats/Highlights */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'Exquisite Styles', value: '10k+', icon: <Scissors className="w-5 h-5" /> },
            { label: 'Years Excellence', value: '15+', icon: <Sparkles className="w-5 h-5" /> },
            { label: 'Happy Clients', value: '5k+', icon: <Heart className="w-5 h-5" /> },
            { label: 'Licensed Experts', value: '12', icon: <ShieldCheck className="w-5 h-5" /> },
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="text-center space-y-2 p-8 glass-card rounded-3xl"
            >
              <div className="flex justify-center text-ash-gray mb-4">{stat.icon}</div>
              <div className="text-3xl font-display italic">{stat.value}</div>
              <div className="text-[10px] font-modern uppercase tracking-widest text-ash-gray">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Services */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end gap-10 mb-20">
          <div className="space-y-4 max-w-xl">
            <span className="text-ash-gray font-modern tracking-[0.4em] uppercase text-[10px]">Artistry In Motion</span>
            <h2 className="text-4xl md:text-6xl font-display italic text-glow">Curated Services</h2>
            <p className="text-ash-gray leading-relaxed font-light">From precision cuts to transformative color, explore our spectrum of premium beauty treatments.</p>
          </div>
          <Link to="/services" className="text-white font-modern uppercase text-xs tracking-widest flex items-center gap-2 group hover:gap-4 transition-all pb-2 border-b border-white/20">
            View All Services <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.slice(0, 3).map((service, idx) => (
            <GlassCard key={service.id} className="group h-[600px]">
              <div className="relative h-2/3 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 grayscale-[40%] group-hover:grayscale-0"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-smoky-black via-transparent to-transparent opacity-60" />
              </div>
              <div className="p-10 space-y-4">
                <h3 className="text-2xl font-display italic">{service.title}</h3>
                <p className="text-ash-gray text-sm line-clamp-2 font-light">{service.description}</p>
                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className="text-[10px] font-modern uppercase tracking-widest text-ash-gray">{service.duration}</span>
                  <button 
                    onClick={() => window.dispatchEvent(new CustomEvent('open-booking'))}
                    className="text-white font-modern uppercase text-[10px] tracking-widest flex items-center gap-2"
                  >
                    Book Now <ArrowRight size={12} />
                  </button>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Transformation Section */}
      <section className="bg-matte-black py-32 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-10 order-2 lg:order-1">
            <div className="space-y-4">
              <span className="text-ash-gray font-modern tracking-[0.4em] uppercase text-[10px]">Real Transformations</span>
              <h2 className="text-4xl md:text-6xl font-display italic">Radiate Confidence</h2>
              <p className="text-ash-gray leading-relaxed font-light">We don't just change your look; we enhance your inner glow. Experience the Mira Bella transformation.</p>
            </div>
            
            <div className="space-y-8">
              {[
                { title: 'The Color Melt', desc: 'Seamless root-to-end transitions that last.' },
                { title: 'Signature Cut', desc: 'Structure that complements your face shape.' },
                { title: 'Bridal Glow', desc: 'Stress-free elegance for your special day.' },
              ].map((item, i) => (
                <div key={i} className="flex gap-6 items-start group">
                  <div className="w-12 h-12 glass rounded-full flex items-center justify-center shrink-0 group-hover:bg-white group-hover:text-smoky-black transition-all">
                    <Star size={18} />
                  </div>
                  <div>
                    <h4 className="text-lg font-display italic mb-1">{item.title}</h4>
                    <p className="text-ash-gray text-sm font-light">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative order-1 lg:order-2">
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden glass p-4">
              <img 
                src="https://images.unsplash.com/photo-1679136341374-28ac37ac1bda?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                alt="After Transformation" 
                className="w-full h-full object-cover rounded-[2.5rem]"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Overlay Glass Card */}
            <motion.div 
              style={{ x: 0, y: 0 }}
              whileInView={{ x: -40, y: -40 }}
              className="absolute -bottom-10 -left-10 lg:-left-20 max-w-xs glass p-8 rounded-3xl space-y-4 border-glow shadow-2xl hidden md:block"
            >
              <Quote className="text-ash-gray opacity-30" size={32} />
              <p className="text-white text-sm font-light italic italic leading-relaxed">
                "I've never felt more beautiful. The team in Tracy really knows how to treat a guest with luxury."
              </p>
              <div>
                <p className="text-xs font-bold font-modern uppercase tracking-widest">— Sarah J.</p>
                <p className="text-[10px] text-ash-gray">Loyal Client for 3 Years</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="relative glass-dark rounded-[3rem] p-12 md:p-24 overflow-hidden border-glow">
          {/* Accent decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-[100px] -mr-32 -mt-32" />
          
          <div className="relative text-center space-y-10">
            <h2 className="text-4xl md:text-6xl font-display italic">Ready for your transformation?</h2>
            <p className="text-ash-gray max-w-lg mx-auto font-light leading-relaxed">
              Book your complimentary consultation today and discover why we're Tracy's most beloved sanctuary.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button 
                onClick={() => window.dispatchEvent(new CustomEvent('open-booking'))}
                className="w-full sm:w-auto bg-white text-smoky-black px-12 py-5 rounded-full font-modern uppercase tracking-widest text-xs hover:bg-soft-silver transition-all duration-300"
              >
                Schedule Appointment
              </button>
              <a 
                href={BUSINESS_INFO.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto border border-white/10 px-12 py-5 rounded-full font-modern uppercase tracking-widest text-xs hover:bg-white hover:text-smoky-black transition-all duration-300 flex items-center justify-center gap-2"
              >
                Message via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
