import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiSearch, FiUser } from 'react-icons/fi';

export default function Navbar() {
  const location = useLocation();
  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Galleries', path: '/galleries' },
    { name: 'Timeline', path: '/timeline' },
    { name: 'Explore', path: '/artifacts' },
    { name: 'Quiz', path: '/quiz' },
    { name: 'Tour', path: '/tour' }
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-museumBg/80 backdrop-blur-md border-b border-goldFrame px-8 py-4 flex justify-between items-center">
      <Link to="/" className="flex flex-col">
        <span className="font-serif text-xl tracking-widest text-museumGold font-bold">HERITAGEVERSE</span>
        <span className="text-[9px] tracking-[0.3em] text-museumMuted uppercase">Virtual Museum</span>
      </Link>
      
      <div className="flex items-center gap-8">
        {navItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={`font-sans text-sm tracking-wide transition-colors duration-300 ${
              location.pathname === item.path ? 'text-museumGold font-semibold' : 'text-museumText/80 hover:text-museumGold'
            }`}
          >
            {item.name}
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-5 text-museumText">
        <Link to="/artifacts" className="hover:text-museumGold transition-colors"><FiSearch size={20} /></Link>
        <Link to="/dashboard" className="hover:text-museumGold transition-colors flex items-center gap-2 border border-goldFrame px-3 py-1.5 rounded-sm bg-museumCard">
          <FiUser size={16} className="text-museumGold" />
          <span className="text-xs uppercase tracking-wider font-sans">User Name</span>
        </Link>
      </div>
    </nav>
  );
}