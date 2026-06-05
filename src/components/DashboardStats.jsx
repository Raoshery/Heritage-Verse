import React from 'react';

export default function DashboardStats({ items }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 font-sans">
      {items.map((stat, idx) => (
        <div key={idx} className="bg-museumCard border border-goldFrame p-5 rounded-sm">
          <p className="text-[10px] tracking-[0.15em] text-museumMuted uppercase font-semibold">{stat.label}</p>
          <p className="font-serif text-3xl text-museumGold font-bold mt-2">{stat.value}</p>
        </div>
      ))}
    </div>
  );
}