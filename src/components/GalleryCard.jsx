import React from 'react';
import { motion } from 'framer-motion';

export default function GalleryCard({ title, count, image, onClick }) {
  return (
    <motion.div 
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
      className="relative h-64 border border-goldFrame rounded-sm overflow-hidden cursor-pointer group bg-museumCard"
    >
      <div className="absolute inset-0 bg-gradient-to-t from-museumBg via-transparent to-transparent z-10 transition-opacity duration-300 group-hover:opacity-80" />
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale group-hover:grayscale-0"
      />
      <div className="absolute bottom-0 left-0 p-5 z-20">
        <h4 className="font-serif text-lg text-museumText group-hover:text-museumGold transition-colors">{title}</h4>
        <p className="text-xs text-museumMuted tracking-wider mt-1">{count} Global Artifacts</p>
      </div>
    </motion.div>
  );
}