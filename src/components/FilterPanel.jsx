import React from 'react';

export default function FilterPanel({ selectedCiv, setSelectedCiv, selectedType, setSelectedType }) {
  const civilizations = ['All', 'Ancient Egypt', 'Mughal Empire', 'Indus Valley', 'Greece', 'Islamic Art', 'Rome'];
  const types = ['All', 'Sculpture', 'Weapon', 'Coin', 'Manuscript', 'Architecture'];

  return (
    <div className="space-y-8 font-sans">
      <div>
        <h4 className="text-xs uppercase tracking-[0.2em] text-museumGold font-bold mb-4">Civilization</h4>
        <div className="space-y-2.5">
          {civilizations.map(civ => (
            <label key={civ} className="flex items-center gap-3 text-xs text-museumMuted cursor-pointer hover:text-museumText">
              <input 
                type="radio" 
                checked={selectedCiv === civ}
                onChange={() => setSelectedCiv(civ)}
                className="accent-museumGold border-goldFrame bg-museumBg" 
              />
              {civ}
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-xs uppercase tracking-[0.2em] text-museumGold font-bold mb-4">Artifact Type</h4>
        <div className="space-y-2.5">
          {types.map(type => (
            <label key={type} className="flex items-center gap-3 text-xs text-museumMuted cursor-pointer hover:text-museumText">
              <input 
                type="radio" 
                checked={selectedType === type}
                onChange={() => setSelectedType(type)}
                className="accent-museumGold border-goldFrame bg-museumBg" 
              />
              {type}
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}