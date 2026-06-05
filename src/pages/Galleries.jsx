import React, { useState } from 'react';
import GalleryCard from '../components/GalleryCard';

const fullGalleries = [
  { title: 'Ancient Egypt', count: '130', type: 'Egypt', image: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&q=80&w=600' },
  { title: 'Mughal Empire', count: '96', type: 'Mughal', image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&q=80&w=600' },
  { title: 'Indus Valley Civilization', count: '50', type: 'Indus', image: 'https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Islamic Art', count: '110', type: 'Islamic', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=600' },
  { title: 'Greek Civilization', count: '70', type: 'Greek', image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&q=80&w=600' },
  { title: 'Roman Empire', count: '60', type: 'Roman', image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&q=80&w=600' },
];

export default function Galleries() {
  const [filter, setFilter] = useState('All');

  return (
    <div className="bg-museumBg min-h-screen pt-28 px-12 pb-20 max-w-7xl mx-auto">
      <div className="text-center mb-12 font-sans">
        <h1 className="font-serif text-4xl text-museumText mb-4">Our Galleries</h1>
        <p className="text-xs text-museumMuted tracking-wide max-w-md mx-auto mb-8">Explore collections from structural eras partitioned by geographic development metrics.</p>
        
        <div className="flex justify-center gap-3 flex-wrap">
          {['All', 'Egypt', 'Mughal', 'Indus', 'Islamic', 'Greek', 'Roman'].map(tab => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-4 py-1.5 text-xs tracking-wider border rounded-sm transition-all uppercase ${
                filter === tab ? 'border-museumGold bg-museumGold text-museumBg font-semibold' : 'border-goldFrame text-museumMuted hover:border-museumText'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {fullGalleries
          .filter(g => filter === 'All' || g.type === filter)
          .map((civ, index) => (
            <GalleryCard key={index} title={civ.title} count={civ.count} image={civ.image} />
          ))}
      </div>
    </div>
  );
}