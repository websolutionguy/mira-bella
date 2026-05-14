import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, MessageSquare } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../../lib/utils';
import { BUSINESS_INFO } from '../../lib/constants';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contact', path: '/contact' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-4',
        scrolled ? 'bg-smoky-black/80 backdrop-blur-xl border-b border-white/10 py-3' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex flex-col">
          <span className="text-2xl font-display italic tracking-tight text-white leading-none">Mira Bella</span>
          <span className="text-[10px] font-modern uppercase tracking-[0.3em] text-ash-gray ml-1">Salon & Spa</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                'text-sm font-modern tracking-widest uppercase transition-colors hover:text-white',
                location.pathname === link.path ? 'text-white' : 'text-ash-gray'
              )}
            >
              {link.name}
            </Link>
          ))}
          <button 
            className="glass px-6 py-2 rounded-full text-xs font-modern uppercase tracking-widest hover:bg-white hover:text-smoky-black transition-all duration-300 border-glow"
            onClick={() => window.dispatchEvent(new CustomEvent('open-booking'))}
          >
            Book Now
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white p-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 glass-dark border-t border-white/10 p-8 flex flex-col gap-6 md:hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  'text-2xl font-display transition-colors',
                  location.pathname === link.path ? 'text-white' : 'text-ash-gray'
                )}
              >
                {link.name}
              </Link>
            ))}
            <div className="flex flex-col gap-4 pt-4 border-t border-white/5">
              <a href={`tel:${BUSINESS_INFO.phone}`} className="flex items-center gap-3 text-ash-gray">
                <Phone size={18} />
                <span className="font-modern uppercase text-xs tracking-widest">{BUSINESS_INFO.phone}</span>
              </a>
              <button 
                className="w-full glass py-4 rounded-xl text-xs font-modern uppercase tracking-widest"
                onClick={() => {
                  setIsOpen(false);
                  window.dispatchEvent(new CustomEvent('open-booking'));
                }}
              >
                Book Appointment
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
