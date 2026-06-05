import React from 'react';
import HeroSection from '../components/HeroSection';
import GalleryCard from '../components/GalleryCard';
import { useNavigate } from 'react-router-dom';

const featuredCivs = [
  { title: 'Ancient Egypt', count: '130', image: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&q=80&w=600' },
  { title: 'Mughal Empire', count: '96', image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&q=80&w=600' },
  { title: 'Indus Valley Civilization', count: '50', image: 'https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Ancient Egypt', count: '130', image: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&q=80&w=600' },
  { title: 'Mughal Empire', count: '96', image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&q=80&w=600' },
  { title: 'Indus Valley Civilization', count: '50', image: 'https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Ancient Egypt', count: '130', image: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&q=80&w=600' },
  { title: 'Mughal Empire', count: '96', image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&q=80&w=600' },
  { title: 'Indus Valley Civilization', count: '50', image: 'https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=1200&q=80' },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <main className="bg-museumBg min-h-screen text-museumText">
      <HeroSection />
      
      <section className="px-12 py-24 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-museumGold font-bold">Curated Portfolios</span>
          <h2 className="font-serif text-4xl text-museumText mt-2">Our Core Historical Galleries</h2>
          <div className="w-12 h-[1px] bg-museumGold mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredCivs.map((civ, index) => (
            <GalleryCard 
              key={index}
              title={civ.title}
              count={civ.count}
              image={civ.image}
              onClick={() => navigate('/galleries')}
            />
          ))}
        </div>
      </section>
    </main>
  );
}