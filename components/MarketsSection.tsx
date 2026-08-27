import React from 'react';
import { ShoppingBag, Fish, Utensils, Sprout, Store } from 'lucide-react';

const markets = [
  {
    title: 'Mercat Municipal de Ciutadella',
    subtitle: 'Pescado y Marisco Fresco',
    address: 'Plaça de la Llibertat (Mercat des Peix)',
    icon: Fish,
    highlight: true,
    items: [
      'Gamba Roja de Menorca: El producto estrella. Pedila en los puestos centrales.',
      'Sepia de la Isla (Sépia de la mar): Crucial para dar sabor y color al sofrito.',
      'Cigalas y Pescado de Roca: Para preparar un fumet (caldo) casero inolvidable.',
    ],
  },
  {
    title: 'Carnicerías Tradicionales del Centro',
    subtitle: 'Pollo, Conejo y Cerdo',
    address: 'Ses Voltes / Celler d\'es Born',
    icon: Utensils,
    highlight: false,
    items: [
      'Pollo de campo y conejo: Si optás por paella mixta o de carne.',
      'Costilla de cerdo o magro: Cortado a trozos pequeños para sofrito.',
    ],
  },
  {
    title: 'Agromart y Verdulerías de Proximidad',
    subtitle: 'Verduras de la Huerta Menorquina',
    address: 'Camí de Maó / Núcleo Urbano',
    icon: Sprout,
    highlight: false,
    items: [
      'Tomàtiga de Ramellet: Tomate de colgar autóctono, imprescindible para el sofrito.',
      'Bajoqueta / Mongeta: Judía verde plana fresca y pimiento rojo local.',
    ],
  },
  {
    title: 'Supermercados Locales (Binipreu / Spar)',
    subtitle: 'Arroz y Especias',
    address: 'Av. de la Constitución / Polígono de Ciutadella',
    icon: Store,
    highlight: false,
    items: [
      'Arroz Bomba o Sénia: Absorbe todo el caldo sin pasarse.',
      'Azafrán en hebra: El toque de color y aroma mediterráneo natural.',
      'Aceite de Oliva Virgen Extra (AOVE): Preferentemente con D.O. Balears.',
    ],
  },
];

export default function MarketsSection() {
  return (
    <section className="bg-white rounded-2xl p-6 md:p-8 shadow-md border border-slate-200">
      <div className="flex items-center gap-3 mb-2">
        <ShoppingBag className="w-7 h-7 text-brand-blue" />
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-brand-navy">
          ¿Dónde comprar los ingredientes en Ciutadella?
        </h2>
      </div>
      <p className="text-slate-600 mb-6">
        Para que una paella salga increíble en Ciutadella, el secreto está en la materia prima local. Aquí tenés los puntos clave de la ciudad:
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {markets.map((market, idx) => {
          const Icon = market.icon;
          return (
            <div
              key={idx}
              className={`p-6 rounded-xl border transition-all duration-200 hover:-translate-y-1 hover:shadow-md ${
                market.highlight
                  ? 'bg-amber-50/60 border-brand-gold'
                  : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="flex items-start gap-4 mb-3">
                <div className="p-3 bg-brand-navy/10 rounded-xl text-brand-navy">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-brand-navy">{market.title}</h3>
                  <span className="text-xs uppercase font-semibold tracking-wide text-brand-blue">
                    {market.subtitle}
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-500 mb-4 font-medium">📍 {market.address}</p>

              <ul className="space-y-2 text-sm text-slate-700">
                {market.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="flex items-start gap-2">
                    <span className="text-brand-gold font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
