import React from 'react';
import { FiFacebook, FiTwitter, FiInstagram, FiYoutube } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="bg-[#030a12] border-t border-goldFrame pt-16 pb-8 px-12 font-sans text-museumMuted">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
        <div>
          <h4 className="font-serif text-lg text-museumGold tracking-wider mb-4">HERITAGEVERSE</h4>
          <p className="text-xs leading-relaxed max-w-xs">
            Preserving the timeless beauty of human history and bringing the ancient wonders directly to your screens through interactive 3D spaces.
          </p>
        </div>
        <div>
          <h5 className="text-museumText text-sm font-semibold tracking-wider mb-4 uppercase">Quick Links</h5>
          <ul className="space-y-2 text-xs">
            <li><a href="/" className="hover:text-museumGold transition-colors">Home Studio</a></li>
            <li><a href="/galleries" className="hover:text-museumGold transition-colors">Galleries Vault</a></li>
            <li><a href="/timeline" className="hover:text-museumGold transition-colors">Chronological Arc</a></li>
            <li><a href="/tour" className="hover:text-museumGold transition-colors">Virtual Rooms</a></li>
          </ul>
        </div>
        <div>
          <h5 className="text-museumText text-sm font-semibold tracking-wider mb-4 uppercase">Support</h5>
          <ul className="space-y-2 text-xs">
            <li><a href="#" className="hover:text-museumGold transition-colors">Technical Helpdesk</a></li>
            <li><a href="#" className="hover:text-museumGold transition-colors">Curator Liaison</a></li>
            <li><a href="#" className="hover:text-museumGold transition-colors">Terms of Heritage Access</a></li>
          </ul>
        </div>
        <div>
          <h5 className="text-museumText text-sm font-semibold tracking-wider mb-4 uppercase">Newsletter</h5>
          <p className="text-xs mb-3">Subscribe to discover newly indexed ancient collections.</p>
          <div className="flex">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="bg-museumCard border border-goldFrame px-3 py-2 text-xs text-museumText focus:outline-none focus:border-museumGold w-full rounded-l"
            />
            <button className="bg-museumGold text-museumBg font-semibold text-xs px-4 rounded-r hover:bg-museumLightGold transition-colors">
              Subscribe
            </button>
          </div>
          <div className="flex gap-4 mt-4 text-museumText">
            <FiFacebook className="hover:text-museumGold cursor-pointer" />
            <FiTwitter className="hover:text-museumGold cursor-pointer" />
            <FiInstagram className="hover:text-museumGold cursor-pointer" />
            <FiYoutube className="hover:text-museumGold cursor-pointer" />
          </div>
        </div>
      </div>
      <div className="text-center border-t border-goldFrame/20 pt-6 text-[11px] tracking-widest uppercase">
        © 2026 HeritageVerse Virtual Museum. All rights reserved.
      </div>
    </footer>
  );
}