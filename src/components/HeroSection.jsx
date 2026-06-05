import React from 'react';
import { motion } from 'framer-motion';
import { FiPlay, FiCompass } from 'react-icons/fi';
import { Link } from 'react-router-dom';

export default function HeroSection() {
  return (
    <div className="relative min-h-screen bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-museumCard via-museumBg to-museumBg flex items-center px-12 overflow-hidden pt-16">
      <div className="max-w-xl z-10">
        <motion.h1 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-serif text-6xl lg:text-7xl text-museumText font-bold leading-tight mb-6"
        >
          Explore.<br />Learn.<br /><span className="text-museumGold">Preserve.</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-museumMuted text-sm leading-relaxed mb-8 font-sans max-w-sm"
        >
          Step into the timeless world of history and discover the stories of ancient civilizations through state-of-the-art cinematic archival curation.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex gap-4 font-sans"
        >
          <Link to="/galleries" className="bg-museumGold text-museumBg text-xs uppercase tracking-wider font-semibold px-6 py-3 rounded-sm flex items-center gap-2 hover:bg-museumLightGold transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg shadow-museumGold/10">
            <FiCompass /> Explore Galleries
          </Link>
          <Link to="/tour" className="border border-goldFrame text-museumText text-xs uppercase tracking-wider font-semibold px-6 py-3 rounded-sm flex items-center gap-2 hover:bg-museumCard transition-all duration-300">
            <FiPlay className="text-museumGold" /> Watch Intro
          </Link>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="grid grid-cols-4 gap-6 mt-16 border-t border-goldFrame/40 pt-8"
        >
          {[
            { value: '50+', label: 'Galleries' },
            { value: '1000+', label: 'Artifacts' },
            { value: '30+', label: 'Civilizations' },
            { value: '10K+', label: 'Visitors' }
          ].map((stat, idx) => (
            <div key={idx}>
              <div className="font-serif text-2xl text-museumGold font-bold">{stat.value}</div>
              <div className="text-[10px] tracking-wider uppercase text-museumMuted mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="absolute right-0 bottom-0 top-0 w-1/2 flex items-center justify-center mix-blend-luminosity opacity-40 pointer-events-none">
        <img 
          src="https://images.unsplash.com/photo-1564399579883-451a5d44ec08?auto=format&fit=crop&w=1200&q=80" 
          alt="Statue of Pharaoh" 
          className="h-[85%] object-contain mask-image-linear"
        />
      </div>
    </div>
  );
}