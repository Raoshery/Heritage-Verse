import React from 'react';
import { motion } from 'framer-motion';

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-50 bg-museumBg flex flex-col justify-center items-center">
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
        className="w-16 h-16 border-2 border-museumGold/20 border-t-museumGold rounded-full mb-4"
      />
      <motion.span 
        initial={{ opacity: 0.3 }}
        animate={{ opacity: 1 }}
        transition={{ yoyo: Infinity, duration: 1 }}
        className="font-serif tracking-[0.4em] text-museumGold text-xs uppercase"
      >
        Securing Historical Vault...
      </motion.span>
    </div>
  );
}