import React, { useState } from 'react';
import { FiMaximize, FiMinus, FiPlus, FiRotateCw, FiInfo } from 'react-icons/fi';

export default function TourViewer({ roomName }) {
  const [zoom, setZoom] = useState(100);

  // Background mock representation mapping for dynamic rooms
  const roomBackgrounds = {
    'Egyptian Hall': 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1400',
    'Mughal Hall': 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&q=80&w=1400',
    'Greek Hall': 'https://images.unsplash.com/photo-1603566636230-6644f56f17e7?auto=format&fit=crop&q=80&w=1400',
    'Islamic Hall': 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1400',
    'Indus Valley Hall': 'https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=1200&q=80'
  };

  return (
    <div className="w-full h-[550px] relative bg-museumBg border border-goldFrame rounded-sm overflow-hidden group">
      <div 
        className="absolute inset-0 transition-transform duration-500 bg-cover bg-center ease-out"
        style={{ 
          backgroundImage: `url(${roomBackgrounds[roomName] || roomBackgrounds['Egyptian Hall']})`,
          transform: `scale(${zoom / 100})`,
          mixBlendMode: 'luminosity'
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-museumBg/90 via-transparent to-museumBg/30" />

      {/* Point of Interest Marker */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 -translate-x-1/2 z-20">
        <div className="relative flex items-center justify-center">
          <span className="animate-ping absolute inline-flex h-6 w-6 rounded-full bg-museumGold opacity-75"></span>
          <button className="relative inline-flex rounded-full h-4 w-4 bg-museumGold border border-museumText shadow-lg flex items-center justify-center text-[8px] text-museumBg font-bold">i</button>
        </div>
      </div>

      <div className="absolute top-4 right-4 z-20 bg-museumCard/80 backdrop-blur border border-goldFrame px-3 py-1.5 rounded-sm flex items-center gap-2 text-museumText text-xs">
        <FiInfo className="text-museumGold" />
        <span>360° Rendering Active</span>
      </div>

      {/* Control Overlay Dashboard */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 bg-museumCard/90 backdrop-blur-md border border-goldFrame px-6 py-3 rounded-full flex items-center gap-6 text-museumMuted">
        <button onClick={() => setZoom(z => Math.max(80, z - 10))} className="hover:text-museumGold transition-colors"><FiMinus size={16} /></button>
        <span className="text-xs uppercase tracking-widest text-museumText font-sans w-12 text-center">{zoom}%</span>
        <button onClick={() => setZoom(z => Math.min(180, z + 10))} className="hover:text-museumGold transition-colors"><FiPlus size={16} /></button>
        <div className="h-4 w-[1px] bg-goldFrame" />
        <button className="hover:text-museumGold transition-colors"><FiRotateCw size={16} /></button>
        <button className="hover:text-museumGold transition-colors"><FiMaximize size={16} /></button>
      </div>
    </div>
  );
}