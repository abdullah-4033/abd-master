"use client"; // Added "use client" for React hooks

import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = ['About', 'Skills', 'Projects', 'Experience', 'Contact'];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-black/80 backdrop-blur-lg border-b border-zinc-800' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          M.Abdullah
        </a>
        <div className="hidden md:flex gap-8">
          {links.map(link => (
            <a key={link} href={`#${link.toLowerCase()}`}
                className="text-zinc-400 hover:text-cyan-400 transition-colors">
              {link}
            </a>
          ))}
        </div>
        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
      {menuOpen && (
        <div className="md:hidden bg-black/95 border-t border-zinc-800">
          {links.map(link => (
            <a key={link} href={`#${link.toLowerCase()}`}
               className="block px-6 py-4 text-zinc-400 hover:text-cyan-400 hover:bg-zinc-900">
              {link}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}