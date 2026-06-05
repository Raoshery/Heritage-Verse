import React from 'react';
import { FiSearch } from 'react-icons/fi';

export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative font-sans">
      <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-museumMuted" size={16} />
      <input 
        type="text"
        placeholder="Search architectural treasures..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-[#030a12] border border-goldFrame text-sm text-museumText pl-10 pr-4 py-2 rounded-sm focus:outline-none focus:border-museumGold tracking-wide placeholder:text-museumMuted/50"
      />
    </div>
  );
}