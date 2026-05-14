import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Phone, MapPin, MessageSquare, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO } from '../../lib/constants';

export function Footer() {
  return (
    <footer className="bg-matte-black border-t border-white/5 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
        {/* Brand */}
        <div className="space-y-6">
          <Link to="/" className="flex flex-col">
            <span className="text-3xl font-display italic text-white">Mira Bella</span>
            <span className="text-[11px] font-modern uppercase tracking-[0.4em] text-ash-gray ml-1">Salon & Spa</span>
          </Link>
          <p className="text-ash-gray/80 text-sm leading-relaxed max-w-xs font-sans">
            A sanctuary of beauty and wellness in the heart of Tracy, CA. We believe every guest deserves a personalized luxury experience.
          </p>
          <div className="flex gap-4">
            <a href={BUSINESS_INFO.facebook} target="_blank" rel="noopener noreferrer" className="p-2 glass rounded-full hover:bg-white hover:text-smoky-black transition-all">
              <Facebook size={18} />
            </a>
            <a href="#" className="p-2 glass rounded-full hover:bg-white hover:text-smoky-black transition-all">
              <Instagram size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-modern uppercase text-[11px] tracking-[0.3em] text-white mb-8">Navigation</h4>
          <ul className="space-y-4">
            {['Home', 'About', 'Services', 'Blog', 'Contact'].map((item) => (
              <li key={item}>
                <Link to={item === 'Home' ? '/' : `/${item.toLowerCase()}`} className="text-ash-gray hover:text-white transition-colors text-sm flex items-center group">
                  <ArrowRight size={14} className="mr-2 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-modern uppercase text-[11px] tracking-[0.3em] text-white mb-8">Get In Touch</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-ash-gray shrink-0" />
              <span className="text-ash-gray text-sm">{BUSINESS_INFO.address}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-ash-gray shrink-0" />
              <a href={`tel:${BUSINESS_INFO.phone}`} className="text-ash-gray hover:text-white transition-colors text-sm">
                {BUSINESS_INFO.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <MessageSquare size={18} className="text-ash-gray shrink-0" />
              <a href={BUSINESS_INFO.whatsapp} target="_blank" rel="noopener noreferrer" className="text-ash-gray hover:text-white transition-colors text-sm">
                WhatsApp Consultation
              </a>
            </li>
          </ul>
        </div>

        {/* Hours */}
        <div>
          <h4 className="font-modern uppercase text-[11px] tracking-[0.3em] text-white mb-8">Opening Hours</h4>
          <ul className="space-y-2">
            {BUSINESS_INFO.hours.map((h) => (
              <li key={h.day} className="flex justify-between text-xs">
                <span className="text-white font-medium">{h.day}</span>
                <span className="text-ash-gray">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-ash-gray text-[10px] uppercase tracking-widest">
          © 2026 Mira Bella Salon. All Rights Reserved.
        </p>
        <p className="text-ash-gray text-[10px] uppercase tracking-widest">
          Designed for Excellence • Tracy, CA
        </p>
      </div>
    </footer>
  );
}
