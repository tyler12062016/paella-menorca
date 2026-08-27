'use client';

import React, { useState } from 'react';
import { ChefHat, Minus, Plus, Check } from 'lucide-react';

interface Ingredient {
  name: string;
  amount: number | null;
  unit: string;
}

const baseIngredients: Ingredient[] = [
  { name: 'Arroz Bomba', amount: 400, unit: 'g' },
  { name: 'Fumet de Pescado (Caldo)', amount: 1.2, unit: 'L' },
  { name: 'Gamba Roja de Menorca', amount: 8, unit: 'unidades' },
  { name: 'Sepia de la Isla', amount: 1, unit: 'unidad grande' },
  { name: 'Cigalas del Mercat des Peix', amount: 4, unit: 'unidades' },
  { name: 'Tomàtiga de Ramellet', amount: 2, unit: 'unidades ralladas' },
  { name: 'Pimiento Rojo', amount: 0.5, unit: 'unidad' },
  { name: 'Dientes de Ajo', amount: 3, unit: 'dientes' },
  { name: 'Azafrán en Hebra', amount: null, unit: '1 pizca' },
  { name: 'Pimentón Dulce', amount: null, unit: '1 cucharadita' },
  { name: 'Aceite de Oliva Virgen Extra', amount: 80, unit: 'ml' },
  { name: 'Sal y Perejil', amount: null, unit: 'al gusto' },
];

export default function IngredientsSection() {
  const [servings, setServings] = useState<number>(4);
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});

  const factor = servings / 4;

  const toggleCheck = (idx: number) => {
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <section className="bg-white rounded-2xl p-6 md:p-8 shadow-md border border-slate-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <ChefHat className="w-7 h-7 text-brand-blue" />
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-brand-navy">
            Ingredientes Necesarios
          </h2>
        </div>

        <div className="flex items-center gap-3 bg-slate-100 px-4 py-2 rounded-full self-start sm:self-auto">
          <span className="text-sm font-semibold text-slate-700">Comensales:</span>
          <button
            onClick={() => setServings((s) => Math.max(1, s - 1))}
            className="w-8 h-8 rounded-full bg-brand-navy text-white flex items-center justify-center font-bold hover:bg-brand-blue transition-colors"
            aria-label="Disminuir raciones"
          >
            <Minus className="w-4 h-4" />
          </button>
          <span className="font-bold text-lg text-brand-navy min-w-[20px] text-center">
            {servings}
          </span>
          <button
            onClick={() => setServings((s) => Math.min(20, s + 1))}
            className="w-8 h-8 rounded-full bg-brand-navy text-white flex items-center justify-center font-bold hover:bg-brand-blue transition-colors"
            aria-label="Aumentar raciones"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {baseIngredients.map((ing, idx) => {
          const isChecked = checkedItems[idx] || false;
          let displayAmount = ing.unit;

          if (ing.amount !== null) {
            const scaled = (ing.amount * factor).toFixed(ing.amount % 1 === 0 ? 0 : 1);
            displayAmount = `${scaled} ${ing.unit}`;
          }

          return (
            <div
              key={idx}
              onClick={() => toggleCheck(idx)}
              className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer select-none transition-all ${
                isChecked
                  ? 'bg-slate-100 border-slate-300 text-slate-400 line-through'
                  : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100'
              }`}
            >
              <div
                className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${
                  isChecked ? 'bg-brand-blue border-brand-blue text-white' : 'border-slate-400'
                }`}
              >
                {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
              </div>
              <span className="text-sm font-medium">
                <strong className={isChecked ? 'text-slate-400' : 'text-brand-navy'}>
                  {displayAmount}
                </strong>{' '}
                - {ing.name}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
