import React, { useState } from 'react';
import SearchBar from '../components/SearchBar';
import FilterPanel from '../components/FilterPanel';
import ArtifactCard from '../components/ArtifactCard';

const mockArtifacts = [
  { id: 'tut-mask', name: 'Tutankhamun Mask', civilization: 'Ancient Egypt', type: 'Sculpture', date: '1323 BC', image: 'https://images.unsplash.com/photo-1608987440113-d30da57f6262?auto=format&fit=crop&q=80&w=400' },
  { id: 'mughal-mini', name: 'Mughal Miniature Painting', civilization: 'Mughal Empire', type: 'Manuscript', date: '16th Century', image: 'https://images.unsplash.com/photo-1580136579312-94651dfd596d?auto=format&fit=crop&q=80&w=400' },
  { id: 'indus-seal', name: 'Indus Valley Seal', civilization: 'Indus Valley', type: 'Coin', date: '2000 BC', image: 'https://images.unsplash.com/photo-1599121175031-897ebd478f00?auto=format&fit=crop&q=80&w=400' },
  { id: 'rosetta', name: 'Rosetta Stone', civilization: 'Ancient Egypt', type: 'Manuscript', date: '196 BC', image: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&q=80&w=400' },
];

export default function ArtifactsList() {
  const [search, setSearch] = useState('');
  const [selectedCiv, setSelectedCiv] = useState('All');
  const [selectedType, setSelectedType] = useState('All');

  const filtered = mockArtifacts.filter(art => {
    const matchesSearch = art.name.toLowerCase().includes(search.toLowerCase());
    const matchesCiv = selectedCiv === 'All' || art.civilization === selectedCiv;
    const matchesType = selectedType === 'All' || art.type === selectedType;
    return matchesSearch && matchesCiv && matchesType;
  });

  return (
    <div className="bg-museumBg min-h-screen pt-24 px-12 pb-16 max-w-7xl mx-auto flex gap-8">
      <div className="w-64 flex-shrink-0 space-y-6">
        <SearchBar value={search} onChange={setSearch} />
        <div className="border border-goldFrame p-5 rounded-sm bg-museumCard">
          <FilterPanel 
            selectedCiv={selectedCiv} 
            setSelectedCiv={setSelectedCiv} 
            selectedType={selectedType} 
            setSelectedType={setSelectedType} 
          />
        </div>
      </div>

      <div className="flex-grow">
        <div className="flex justify-between items-center mb-6 font-sans">
          <p className="text-xs text-museumMuted">Showing <span className="text-museumGold font-bold">{filtered.length}</span> of 1000+ artifacts</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {filtered.map((art) => (
            <ArtifactCard key={art.id} {...art} />
          ))}
        </div>
      </div>
    </div>
  );
}