import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const events = [
  { era: '2500 BC', title: 'Indus Valley Civilization', desc: 'Mohenjo-daro peak city construction.', img: 'https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=1200&q=80' },
  { era: '1300 BC', title: 'Ancient Egypt New Kingdom', desc: 'Rule of King Tutankhamun and Luxor expansions.', img: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&q=80&w=400' },
  { era: '500 BC', title: 'Greek Classical Period', desc: 'Golden age of Athens philosophy and Parthenon build.', img: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&q=80&w=400' },
  { era: '300 AD', title: 'Roman Empire Peak', desc: 'Colosseum games and systemic Mediterranean dominance.', img: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&q=80&w=400' },
  { era: '1526 AD', title: 'Mughal Empire Begins', desc: 'Baburs triumph establishing majestic South-Asian architecture.', img: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&q=80&w=400' }
];

export default function Timeline() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <div className="w-full relative px-4 py-8">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h2 className="font-serif text-3xl text-museumText">History Timeline</h2>
          <p className="text-xs text-museumMuted mt-1">Explore historical transitions across systemic intervals.</p>
        </div>
        <div className="flex gap-2">
          <button 
            disabled={activeIdx === 0} 
            onClick={() => setActiveIdx(prev => prev - 1)}
            className="p-2 border border-goldFrame disabled:opacity-30 text-museumGold hover:bg-museumCard"
          >
            <FiChevronLeft />
          </button>
          <button 
            disabled={activeIdx === events.length - 1} 
            onClick={() => setActiveIdx(prev => prev + 1)}
            className="p-2 border border-goldFrame disabled:opacity-30 text-museumGold hover:bg-museumCard"
          >
            <FiChevronRight />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
        {events.map((evt, idx) => (
          <motion.div 
            key={idx}
            animate={{ opacity: activeIdx === idx ? 1 : 0.4, scale: activeIdx === idx ? 1.02 : 0.98 }}
            className={`bg-museumCard border p-4 cursor-pointer transition-colors ${activeIdx === idx ? 'border-museumGold' : 'border-goldFrame'}`}
            onClick={() => setActiveIdx(idx)}
          >
            <span className="font-sans text-xs text-museumGold tracking-widest font-bold block mb-2">{evt.era}</span>
            <div className="h-32 mb-3 overflow-hidden rounded-sm bg-museumBg">
              <img src={evt.img} alt={evt.title} className="w-full h-full object-cover filter contrast-125 saturate-50" />
            </div>
            <h4 className="font-serif text-sm text-museumText line-clamp-1">{evt.title}</h4>
            <p className="font-sans text-xs text-museumMuted mt-1.5 line-clamp-2">{evt.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}