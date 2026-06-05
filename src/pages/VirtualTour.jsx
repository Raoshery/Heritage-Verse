import React from 'react';
import TourViewer from '../components/TourViewer';
import { useMuseum } from '../context/MuseumContext';

export default function VirtualTour() {
  const { currentRoom, setCurrentRoom } = useMuseum();
  const rooms = ['Egyptian Hall', 'Mughal Hall', 'Greek Hall', 'Islamic Hall', 'Indus Valley Hall'];

  return (
    <div className="bg-museumBg min-h-screen pt-24 px-12 pb-16 max-w-7xl mx-auto font-sans flex gap-8">
      <div className="w-64 flex-shrink-0">
        <h3 className="text-xs uppercase tracking-[0.2em] text-museumGold font-bold mb-4">Museum Rooms</h3>
        <div className="space-y-2">
          {rooms.map(room => (
            <button
              key={room}
              onClick={() => setCurrentRoom(room)}
              className={`w-full text-left px-4 py-3 text-xs uppercase tracking-wider rounded-sm border transition-all ${
                currentRoom === room 
                  ? 'border-museumGold bg-museumGold/10 text-museumGold font-bold' 
                  : 'border-goldFrame text-museumMuted hover:border-museumText bg-museumCard'
              }`}
            >
              {room}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-grow">
        <div className="mb-4">
          <h1 className="font-serif text-3xl text-museumText">{currentRoom}</h1>
          <p className="text-xs text-museumMuted mt-1">Spatial interactive 360 overview exploration dashboard module.</p>
        </div>
        <TourViewer roomName={currentRoom} />
      </div>
    </div>
  );
}