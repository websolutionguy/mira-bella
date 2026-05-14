import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, MapPin, MessageSquare, Facebook, Instagram, Send, CheckCircle2, Clock } from 'lucide-react';
import { BUSINESS_INFO } from '../lib/constants';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <div className="pt-32 space-y-32 pb-32">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-end">
        <div className="space-y-8">
          <span className="text-ash-gray font-modern tracking-[0.4em] uppercase text-[10px]">Connect With Us</span>
          <h1 className="text-5xl md:text-8xl font-display italic text-white text-glow leading-none">Personalized <br />Consultation</h1>
          <p className="text-ash-gray max-w-sm font-light text-xl leading-relaxed">
             A sanctuary for beauty experts and style enthusiasts. Visit us in the heart of Tracy.
          </p>
        </div>
        
        <div className="flex flex-col gap-8 pb-4">
           {[
             { title: 'Call Us', value: BUSINESS_INFO.phone, icon: <Phone size={20} />, link: `tel:${BUSINESS_INFO.phone}` },
             { title: 'WhatsApp', value: 'Chat with Specialist', icon: <MessageSquare size={20} />, link: BUSINESS_INFO.whatsapp },
           ].map((contact, i) => (
             <a 
               key={i}
               href={contact.link}
               target="_blank"
               rel="noopener noreferrer"
               className="flex items-center justify-between p-8 glass rounded-[2rem] group hover:border-white/30 transition-all"
             >
                <div className="flex items-center gap-6">
                   <div className="w-12 h-12 glass rounded-full flex items-center justify-center text-ash-gray group-hover:bg-white group-hover:text-smoky-black transition-all">
                      {contact.icon}
                   </div>
                   <div>
                      <p className="text-[10px] font-modern uppercase tracking-widest text-ash-gray mb-1">{contact.title}</p>
                      <p className="text-lg font-display italic text-white">{contact.value}</p>
                   </div>
                </div>
                <div className="w-10 h-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                   <Send size={18} className="-rotate-45" />
                </div>
             </a>
           ))}
        </div>
      </section>

      {/* Main Contact Form & Info */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20">
         {/* Form Side */}
         <div className="glass p-10 md:p-16 rounded-[4rem] space-y-12">
            {!isSuccess ? (
              <>
                <div className="space-y-4">
                  <h2 className="text-4xl font-display italic">Send a Message</h2>
                  <p className="text-ash-gray font-light">Have a query about our services or need a quick consultation? We're here to help.</p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-6">
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-modern uppercase tracking-widest text-ash-gray px-1">Full Name</label>
                        <input 
                          type="text" 
                          required 
                          className="w-full glass-dark border border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-white/30"
                          placeholder="Jane Cooper"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-modern uppercase tracking-widest text-ash-gray px-1">Email Address</label>
                        <input 
                          type="email" 
                          required 
                          className="w-full glass-dark border border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-white/30"
                          placeholder="jane@example.com"
                        />
                      </div>
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-modern uppercase tracking-widest text-ash-gray px-1">Subject</label>
                      <select className="w-full glass-dark border border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-white/30 appearance-none">
                         <option>General Inquiry</option>
                         <option>Appointment Issue</option>
                         <option>Career Opportunities</option>
                         <option>Feedback</option>
                      </select>
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-modern uppercase tracking-widest text-ash-gray px-1">Message</label>
                      <textarea 
                        rows={5}
                        required
                        className="w-full glass-dark border border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-white/30 resize-none"
                        placeholder="Your message here..."
                      />
                   </div>
                   <button 
                     type="submit"
                     disabled={isSubmitting}
                     className="w-full bg-white text-smoky-black py-5 rounded-2xl text-[10px] font-modern uppercase tracking-[0.2em] font-bold hover:bg-soft-silver transition-all flex items-center justify-center gap-3"
                   >
                     {isSubmitting ? (
                        <div className="w-4 h-4 border-2 border-smoky-black/30 border-t-smoky-black rounded-full animate-spin" />
                     ) : (
                        <>Send Message <Send size={14} /></>
                     )}
                   </button>
                </form>
              </>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-20 space-y-8"
              >
                 <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto shadow-2xl">
                    <CheckCircle2 size={48} className="text-smoky-black" />
                 </div>
                 <div className="space-y-2">
                    <h3 className="text-3xl font-display italic">Message Delivered</h3>
                    <p className="text-ash-gray font-light max-w-xs mx-auto">Our guest relations team will review your message and reply within 24 business hours.</p>
                 </div>
                 <button 
                   onClick={() => setIsSuccess(false)}
                   className="text-white text-[10px] font-modern uppercase tracking-widest underline underline-offset-8"
                 >
                    Send Another Message
                 </button>
              </motion.div>
            )}
         </div>

         {/* Info Side */}
         <div className="flex flex-col gap-12 py-10">
            <div className="space-y-8">
               <h3 className="text-3xl font-display italic">Tracy Location</h3>
               <div className="space-y-6">
                  <div className="flex gap-4 items-start">
                     <MapPin className="text-ash-gray mt-1 shrink-0" size={20} />
                     <div className="space-y-2">
                        <p className="text-white text-lg font-sans leading-tight">{BUSINESS_INFO.address}</p>
                        <a 
                          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSINESS_INFO.address)}`} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-[10px] font-modern uppercase tracking-widest text-ash-gray hover:text-white underline underline-offset-4"
                        >
                          View on Google Maps
                        </a>
                     </div>
                  </div>
                  <div className="flex gap-4 items-start">
                     <Clock className="text-ash-gray mt-1 shrink-0" size={20} />
                     <div className="space-y-4">
                        <p className="text-white text-lg font-sans">Business Hours</p>
                        <div className="grid grid-cols-2 gap-x-8 gap-y-2">
                           {BUSINESS_INFO.hours.map(h => (
                             <div key={h.day} className="flex justify-between text-xs gap-4">
                                <span className="text-ash-gray uppercase tracking-widest text-[9px]">{h.day}</span>
                                <span className="text-white font-medium">{h.time}</span>
                             </div>
                           ))}
                        </div>
                     </div>
                  </div>
               </div>
            </div>

            <div className="space-y-8 flex-grow">
               <h3 className="text-3xl font-display italic">Social Community</h3>
               <div className="grid grid-cols-2 gap-4">
                  <a href={BUSINESS_INFO.facebook} target="_blank" rel="noopener noreferrer" className="glass p-6 rounded-2xl flex items-center gap-4 group hover:bg-white transition-all">
                     <Facebook className="text-ash-gray group-hover:text-smoky-black transition-all" size={20} />
                     <span className="text-[10px] font-modern uppercase tracking-widest text-ash-gray group-hover:text-smoky-black">Facebook</span>
                  </a>
                  <a href="#" className="glass p-6 rounded-2xl flex items-center gap-4 group hover:bg-white transition-all">
                     <Instagram className="text-ash-gray group-hover:text-smoky-black transition-all" size={20} />
                     <span className="text-[10px] font-modern uppercase tracking-widest text-ash-gray group-hover:text-smoky-black">Instagram</span>
                  </a>
               </div>
            </div>

            {/* Static Map Placeholder (Simulated) */}
            <div className="h-64 glass rounded-[2.5rem] overflow-hidden border border-white/5 relative">
               <div className="absolute inset-0 bg-ash-gray/10 flex items-center justify-center p-12 text-center">
                  <div className="space-y-4">
                     <MapPin size={32} className="mx-auto text-ash-gray opacity-30" />
                     <p className="text-[10px] font-modern uppercase tracking-widest text-ash-gray">Interactive Map Loading...</p>
                  </div>
               </div>
               {/* Embed real map if possible, or just style it premium */}
               <iframe 
                 title="Mira Bella Salon Location"
                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3161.4284897003445!2d-121.4304856!3d37.7342934!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x809015c9c9b9b9b9%3A0x6b9b9b9b9b9b9b9b!2s63%20W%2010th%20St%2C%20Tracy%2C%20CA%2095376!5e0!3m2!1sen!2sus!4v1620980000000!5m2!1sen!2sus"
                 className="w-full h-full grayscale invert opacity-50 contrast-125"
                 loading="lazy"
               />
            </div>
         </div>
      </section>
    </div>
  );
}
