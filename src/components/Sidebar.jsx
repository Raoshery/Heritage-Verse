import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiGrid, FiHeart, FiAward, FiSettings, FiBriefcase, FiCompass } from 'react-icons/fi';

export default function Sidebar({ mode = 'user' }) {
  const location = useLocation();

  const userMenu = [
    { name: 'Dashboard', path: '/dashboard', icon: <FiGrid /> },
    { name: 'My Favorites', path: '/dashboard/favorites', icon: <FiHeart /> },
    { name: 'Achievements', path: '/dashboard/achievements', icon: <FiAward /> },
    { name: 'Settings', path: '/dashboard/settings', icon: <FiSettings /> },
  ];

  const adminMenu = [
    { name: 'Overview', path: '/admin', icon: <FiGrid /> },
    { name: 'Manage Galleries', path: '/admin/galleries', icon: <FiCompass /> },
    { name: 'Manage Artifacts', path: '/admin/artifacts', icon: <FiBriefcase /> },
    { name: 'Global Settings', path: '/admin/settings', icon: <FiSettings /> },
  ];

  const currentMenu = mode === 'admin' ? adminMenu : userMenu;

  return (
    <aside className="w-64 bg-museumCard border-r border-goldFrame h-screen sticky top-0 pt-24 px-4 font-sans flex flex-col justify-between pb-8">
      <div className="space-y-1">
        {currentMenu.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-3.5 px-4 py-3 rounded-sm text-sm tracking-wide transition-all ${
                isActive 
                  ? 'bg-museumGold/10 text-museumGold border-l-2 border-museumGold font-semibold' 
                  : 'text-museumMuted hover:text-museumText hover:bg-museumBg/40'
              }`}
            >
              {item.icon}
              {item.name}
            </Link>
          );
        })}
      </div>
      <div className="p-4 border border-goldFrame/20 bg-museumBg rounded-sm text-center">
        <p className="text-[10px] uppercase tracking-[0.2em] text-museumGold">System Profile</p>
        <p className="text-xs text-museumText mt-1 font-serif">{mode === 'admin' ? 'Root Administrator' : 'Premium Tier'}</p>
      </div>
    </aside>
  );
}