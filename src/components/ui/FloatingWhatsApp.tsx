import React from 'react';
import { MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { BUSINESS_INFO } from '../../lib/constants';

export function FloatingWhatsApp() {
  return (
    <motion.a
      href={BUSINESS_INFO.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-2xl flex items-center justify-center border-glow"
    >
      <MessageCircle size={28} />
      <span className="absolute -top-12 right-0 bg-white text-smoky-black text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2">
        Chat with us
        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
      </span>
    </motion.a>
  );
}
