import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, User, Phone, CheckCircle2, Scissors, Info } from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../../lib/constants';
import { cn } from '../../lib/utils';

export function BookingModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [formData, setFormData] = useState({
    service: '',
    date: '',
    time: '',
    name: '',
    phone: '',
    consultationType: 'In-person',
    goals: '',
  });

  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
      setStep(1);
      setIsSuccess(false);
    };
    window.addEventListener('open-booking', handleOpen);
    return () => window.removeEventListener('open-booking', handleOpen);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
      return;
    }
    
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 2000);
  };

  const closeModal = () => {
    setIsOpen(false);
    setStep(1);
    setFormData({
      service: '',
      date: '',
      time: '',
      name: '',
      phone: '',
      consultationType: 'In-person',
      goals: '',
    });
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[60] flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-smoky-black/90 backdrop-blur-md"
          onClick={closeModal}
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-xl glass rounded-3xl overflow-hidden"
        >
          {/* Header */}
          <div className="relative h-32 bg-ash-gray/10 flex items-center justify-center border-b border-white/10">
            <button 
              onClick={closeModal}
              className="absolute top-6 right-6 p-2 hover:bg-white/10 rounded-full transition-colors"
            >
              <X size={20} />
            </button>
            <div className="text-center">
              <h2 className="text-2xl font-display italic">Reserve Your Experience</h2>
              <div className="flex items-center justify-center gap-2 mt-2">
                {[1, 2, 3].map((i) => (
                  <div 
                    key={i}
                    className={cn(
                      "h-1 transition-all duration-300 rounded-full",
                      step === i ? "w-8 bg-white" : "w-4 bg-white/20"
                    )}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="p-8">
            {!isSuccess ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                {step === 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-4"
                  >
                    <label className="block">
                      <span className="text-[10px] font-modern uppercase tracking-widest text-ash-gray mb-2 block">Choose Service</span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {SERVICES.concat({
                          id: 'consultation',
                          title: 'Expert Consultation',
                          description: '',
                          benefits: [],
                          duration: '15 mins',
                          image: ''
                        }).map((s) => (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => setFormData({ ...formData, service: s.title })}
                            className={cn(
                              "text-left p-4 rounded-xl border transition-all duration-300",
                              formData.service === s.title 
                                ? "bg-white text-smoky-black border-white" 
                                : "bg-white/5 border-white/10 hover:border-white/30"
                            )}
                          >
                            <span className="text-xs font-semibold block">{s.title}</span>
                            <span className="text-[10px] opacity-60">{s.duration}</span>
                          </button>
                        ))}
                      </div>
                    </label>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-6"
                  >
                    <div className="space-y-4">
                      <label className="block">
                        <span className="text-[10px] font-modern uppercase tracking-widest text-ash-gray mb-2 block">Select Date</span>
                        <div className="relative">
                          <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-ash-gray" size={18} />
                          <input 
                            type="date"
                            required
                            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-white/30"
                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                            value={formData.date}
                          />
                        </div>
                      </label>
                    </div>
                    <div className="space-y-4">
                      <label className="block">
                        <span className="text-[10px] font-modern uppercase tracking-widest text-ash-gray mb-2 block">Select Time</span>
                        <div className="relative">
                          <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-ash-gray" size={18} />
                          <select 
                            required
                            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-white/30 appearance-none"
                            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                            value={formData.time}
                          >
                            <option value="" className="bg-smoky-black">Choose Time</option>
                            {['10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'].map(t => (
                              <option key={t} value={t} className="bg-smoky-black">{t}</option>
                            ))}
                          </select>
                        </div>
                      </label>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="block">
                        <span className="text-[10px] font-modern uppercase tracking-widest text-ash-gray mb-2 block">Full Name</span>
                        <div className="relative">
                          <User className="absolute left-4 top-1/2 -translate-y-1/2 text-ash-gray" size={18} />
                          <input 
                            type="text"
                            required
                            placeholder="Your Name"
                            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-white/30"
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            value={formData.name}
                          />
                        </div>
                      </label>
                      <label className="block">
                        <span className="text-[10px] font-modern uppercase tracking-widest text-ash-gray mb-2 block">Phone Number</span>
                        <div className="relative">
                          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-ash-gray" size={18} />
                          <input 
                            type="tel"
                            required
                            placeholder="+1 (555) 000-0000"
                            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-white/30"
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            value={formData.phone}
                          />
                        </div>
                      </label>
                    </div>
                    <label className="block">
                      <span className="text-[10px] font-modern uppercase tracking-widest text-ash-gray mb-2 block">Beauty Goals / Occasion</span>
                      <textarea 
                        rows={3}
                        placeholder="Tell us about your desired look..."
                        className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm focus:outline-none focus:border-white/30 resize-none"
                        onChange={(e) => setFormData({ ...formData, goals: e.target.value })}
                        value={formData.goals}
                      />
                    </label>
                  </motion.div>
                )}

                <div className="pt-4 flex gap-3">
                  {step > 1 && (
                    <button
                      type="button"
                      onClick={() => setStep(step - 1)}
                      className="px-8 py-4 rounded-xl border border-white/10 text-xs font-modern uppercase tracking-widest hover:bg-white/5"
                    >
                      Back
                    </button>
                  )}
                  <button
                    type="submit"
                    disabled={isSubmitting || (step === 1 && !formData.service)}
                    className="flex-1 bg-white text-smoky-black py-4 rounded-xl text-xs font-modern uppercase tracking-widest hover:bg-soft-silver transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <div className="w-4 h-4 border-2 border-smoky-black/30 border-t-smoky-black rounded-full animate-spin" />
                    ) : (
                      step === 3 ? 'Confirm Booking' : 'Next Step'
                    )}
                  </button>
                </div>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8 space-y-6"
              >
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 size={40} className="text-smoky-black" />
                </div>
                <div>
                  <h3 className="text-2xl font-display italic mb-2 text-glow">Thank You, {formData.name.split(' ')[0]}!</h3>
                  <p className="text-ash-gray text-sm max-w-xs mx-auto">
                    Your appointment for <span className="text-white">{formData.service}</span> has been requested. We will contact you shortly to confirm.
                  </p>
                </div>
                <div className="p-4 glass rounded-xl text-left space-y-2 max-w-xs mx-auto">
                  <div className="flex justify-between text-[10px] uppercase tracking-widest opacity-60">
                    <span>Date & Time</span>
                    <span>Service</span>
                  </div>
                  <div className="flex justify-between text-xs font-medium">
                    <span>{formData.date} @ {formData.time}</span>
                    <span>{formData.service}</span>
                  </div>
                </div>
                <div className="flex flex-col gap-3">
                  <button 
                    onClick={closeModal}
                    className="w-full bg-white text-smoky-black py-4 rounded-xl text-xs font-modern uppercase tracking-widest"
                  >
                    Close
                  </button>
                  <a 
                    href={BUSINESS_INFO.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full border border-white/10 py-4 rounded-xl text-xs font-modern uppercase tracking-widest hover:bg-white/5 transition-colors"
                  >
                    Follow up on WhatsApp
                  </a>
                </div>
              </motion.div>
            )}
          </div>

          {/* Footer Info */}
          {!isSuccess && (
            <div className="p-6 bg-white/5 border-t border-white/5 flex items-center gap-3 text-xs text-ash-gray">
              <Info size={14} className="shrink-0" />
              <p>Requested bookings are subject to availability. Our team will verify and confirm within 2 hours.</p>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
