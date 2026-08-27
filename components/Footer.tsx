import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 py-8 text-center mt-auto">
      <div className="max-w-4xl mx-auto px-4 space-y-2">
        <p className="font-semibold text-brand-navy">
          Bon Profit! 🥘 Disfrutá de tu paella al estilo de Ciutadella de Menorca.
        </p>
        <p className="text-sm font-medium text-slate-700">
          Creado por <span className="font-bold text-brand-blue">Tyler Joan Armijos Nivelo</span>
        </p>
        <p className="text-xs text-slate-500">
          Hecho con Next.js & Tailwind CSS para amantes de la buena gastronomía mediterránea.
        </p>
      </div>
    </footer>
  );
}
