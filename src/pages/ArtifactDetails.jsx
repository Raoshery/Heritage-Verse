import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiHeart, FiVolume2, FiRotateCcw, FiArrowLeft } from 'react-icons/fi';
import { useMuseum } from '../context/MuseumContext';

export default function ArtifactDetails() {
  const { id } = useParams();
  const { favorites, toggleFavorite } = useMuseum();
  const isFav = favorites.includes(id);

  // Fallback structural entity data mock matching Tutankhamun configuration blueprint
  const artifact = {
    id: 'tut-mask',
    name: 'Tutankhamun Mask',
    civilization: 'Ancient Egypt, 1323 BC',
    description: 'The golden funerary mask of Pharaoh Tutankhamun is one of the most iconic artifacts from ancient Egypt. Discovered by Howard Carter in 1922 within KV62 archive structures.',
    material: 'Gold, Lapis Lazuli, Quartz',
    dimensions: '54 cm height',
    location: 'Valley of the Kings, Egypt',
    currentLocation: 'Egyptian Museum, Cairo',
    image: 'https://images.unsplash.com/photo-1608987440113-d30da57f6262?auto=format&fit=crop&q=80&w=600'
  };

  return (
    <div className="bg-museumBg min-h-screen pt-28 px-12 pb-16 max-w-7xl mx-auto font-sans">
      <Link to="/artifacts" className="inline-flex items-center gap-2 text-xs text-museumGold uppercase tracking-wider mb-8 hover:text-museumLightGold transition-colors">
        <FiArrowLeft /> Back to Gallery Vault
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-1 flex lg:flex-col gap-3">
          {[1, 2, 3].map(i => (
            <div key={i} className="w-16 h-16 border border-goldFrame p-1 bg-museumCard rounded-sm cursor-pointer mix-blend-luminosity">
              <img src={artifact.image} alt="" className="w-full h-full object-contain" />
            </div>
          ))}
        </div>

        <div className="lg:col-span-6 bg-museumCard border border-goldFrame rounded-sm p-8 flex items-center justify-center min-h-[450px]">
          <img src={artifact.image} alt={artifact.name} className="max-h-[400px] object-contain filter drop-shadow-[0_10px_30px_rgba(212,175,55,0.15)]" />
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <span className="text-xs tracking-widest text-museumGold uppercase font-bold">{artifact.civilization}</span>
            <h1 className="font-serif text-4xl text-museumText mt-2 mb-4">{artifact.name}</h1>
            <p className="text-xs text-museumMuted leading-relaxed mb-6">{artifact.description}</p>
            
            <div className="border-t border-goldFrame/20 pt-4 space-y-2 text-xs">
              <div className="flex justify-between"><span className="text-museumMuted">Material</span><span className="text-museumText font-medium">{artifact.material}</span></div>
              <div className="flex justify-between"><span className="text-museumMuted">Dimensions</span><span className="text-museumText font-medium">{artifact.dimensions}</span></div>
              <div className="flex justify-between"><span className="text-museumMuted">Location Found</span><span className="text-museumText font-medium">{artifact.location}</span></div>
              <div className="flex justify-between"><span className="text-museumMuted">Current Curation</span><span className="text-museumText font-medium">{artifact.currentLocation}</span></div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 mt-8">
            <button 
              onClick={() => toggleFavorite(artifact.id)}
              className={`flex items-center justify-center gap-2 border p-3 text-xs uppercase tracking-wider font-semibold rounded-sm transition-colors ${
                isFav ? 'border-red-500 bg-red-500/10 text-red-400' : 'border-goldFrame text-museumText hover:bg-museumCard'
              }`}
            >
              <FiHeart fill={isFav ? "currentColor" : "none"} /> {isFav ? 'Saved' : 'Favorite'}
            </button>
            <button className="flex items-center justify-center gap-2 border border-goldFrame text-museumText p-3 text-xs uppercase tracking-wider font-semibold rounded-sm hover:bg-museumCard transition-colors">
              <FiVolume2 className="text-museumGold" /> Audio Guide
            </button>
            <Link to="/tour" className="flex items-center justify-center gap-2 bg-museumGold text-museumBg p-3 text-xs uppercase tracking-wider font-semibold rounded-sm hover:bg-museumLightGold transition-colors text-center">
              <FiRotateCcw /> 360° View
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}