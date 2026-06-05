import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function ArtifactCard({ id, name, civilization, date, image }) {
  return (
    <Link to={`/artifact/${id}`}>
      <motion.div 
        whileHover={{ y: -4, boxShadow: "0 10px 20px rgba(212,175,55,0.05)" }}
        className="bg-museumCard border border-goldFrame p-4 flex flex-col h-full rounded-sm group cursor-pointer"
      >
        <div className="h-48 overflow-hidden bg-[#030a12] border border-goldFrame/10 mb-4 rounded-sm flex items-center justify-center">
          <img 
            src={image} 
            alt={name} 
            className="h-full w-full object-contain p-2 transform transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="flex-grow flex flex-col justify-between">
          <div>
            <h5 className="font-serif text-sm text-museumText line-clamp-1 group-hover:text-museumGold transition-colors">{name}</h5>
            <p className="text-[11px] font-sans text-museumGold tracking-wide mt-1">{civilization}</p>
          </div>
          <p className="text-[10px] font-sans text-museumMuted mt-3 tracking-widest uppercase">{date}</p>
        </div>
      </motion.div>
    </Link>
  );
}