import React from 'react';
import { Clock, Flame, MapPin, User } from 'lucide-react';

export default function Header() {
  return (
    <header className="relative bg-gradient-to-br from-brand-navy to-brand-dark text-white py-16 px-4 text-center overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-10">
        <span className="inline-block bg-brand-gold text-brand-navy font-bold text-xs px-4 py-1 rounded-full uppercase tracking-wider mb-4 shadow-sm">
          Gastronomía de Menorca
        </span>
        <h1 className="font-serif text-4xl md:text-6xl font-bold mb-4 tracking-tight">
          Paella de Ciutadella
        </h1>
        <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-6 font-light leading-relaxed">
          Guía paso a paso con productos frescos del Mercat Municipal y el sabor auténtico del Mediterráneo menorquín.
        </p>

        <div className="flex flex-wrap justify-center gap-4 text-sm font-semibold">
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
            <User className="w-4 h-4 text-brand-gold" />
            <span>Creado por Tyler Joan Armijos Nivelo</span>
          </div>
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
            <Clock className="w-4 h-4 text-brand-gold" />
            <span>Prep: 30 min</span>
          </div>
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
            <Flame className="w-4 h-4 text-brand-gold" />
            <span>Cocción: 20 min</span>
          </div>
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
            <MapPin className="w-4 h-4 text-brand-gold" />
            <span>Ciutadella de Menorca</span>
          </div>
        </div>
      </div>
    </header>
  );
}
