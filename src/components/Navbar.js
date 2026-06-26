"use client";
import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-white border-b border-gray-200 shadow-sm relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex justify-between items-center">
        
        
        <Link href="/" className="text-2xl font-bold text-custom-primary tracking-wide">
          LocaTunisie
        </Link>

      
        <button 
          className="md:hidden p-2 text-gray-600"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>

        
        <div className={`${isOpen ? 'flex' : 'hidden'} md:flex flex-col md:flex-row absolute md:static top-20 left-0 w-full md:w-auto bg-white md:bg-transparent p-6 md:p-0 gap-6 text-sm font-semibold text-gray-600 shadow-lg md:shadow-none z-50`}>
          <Link href="/" onClick={() => setIsOpen(false)}>Accueil</Link>
          <Link href="/logements" onClick={() => setIsOpen(false)}>Logements</Link>
          <Link href="/inscription" onClick={() => setIsOpen(false)}>Inscription</Link>
          <Link href="/contact" onClick={() => setIsOpen(false)}>Contact</Link>
        </div>
        
        
        <div className="hidden md:block">
          <button className="bg-custom-primary hover:bg-yellow-600 text-white font-bold px-6 py-2.5 rounded-lg transition-all text-sm">
            Connexion
          </button>
        </div>
      </div>
    </nav>
  );
}