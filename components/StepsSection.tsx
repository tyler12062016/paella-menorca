'use client';

import React, { useState, useEffect } from 'react';
import { Flame, Play, Pause, RotateCcw, CheckCircle2 } from 'lucide-react';

const steps = [
  {
    step: 1,
    title: 'Preparación del Fumet (Caldo de Pescado)',
    desc: 'En una olla aparte, poné a hervir las morrallas de pescado de roca compradas en el Mercat Municipal con un chorro de aceite, una cabeza de ajo, cebolla y perejil. Mantenelo bien caliente a fuego lento durante toda la cocción.',
  },
  {
    step: 2,
    title: 'Marcar el Marisco de Ciutadella',
    desc: 'Poné la paella a fuego medio con un buen chorro de Aceite de Oliva Virgen Extra. Dorá ligeramente las gambas rojas y las cigalas durante 1 minuto por lado (solo sellar). Retiralas y reservalas en un plato aparte para agregarlas al final.',
  },
  {
    step: 3,
    title: 'El Sofrito Menorquín',
    desc: 'En el mismo aceite con los jugos del marisco, agregá la sepia cortada a trocitos pequeños hasta que empiece a chisporrotear. Sumá el pimiento rojo troceado, los ajos picados y finalmente la tomàtiga de ramellet rallada. Cociná a fuego suave hasta obtener un sofrito oscuro y concentrado.',
  },
  {
    step: 4,
    title: 'Nacarar el Arroz y Añadir el Azafrán',
    desc: 'Agregá el arroz Bomba a la paella y sofríelo junto con el sofrito durante 2 minutos hasta que el grano esté translúcido (nacarado). Añadí las hebras de azafrán tostadas y una cucharadita de pimentón dulce (cuidando que no se queme).',
  },
  {
    step: 5,
    title: 'Cocción del Arroz (18 a 20 Minutos)',
    desc: 'Verté el fumet hirviendo (la proporción es de 3 partes de caldo por 1 de arroz Bomba). Mantené a fuego vivo durante los primeros 8-10 minutos. Luego bajá a fuego medio-suave los siguientes 8 minutos. Colocá las gambas rojas reservadas por encima en los últimos 3 minutos.',
  },
  {
    step: 6,
    title: 'El Socarrat y Reposo Obligatorio',
    desc: 'Si querés conseguir el crujiente característico en el fondo (socarrat), subí el fuego al máximo en el último minuto hasta escuchar un chispazo sutil. Apagá el fuego, cubrí la paella con un paño limpio o papel de cocina y dejala reposar 5 minutos antes de servir.',
  },
];

export default function StepsSection() {
  const [completedSteps, setCompletedSteps] = useState<Record<number, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState<number>(18 * 60);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isRunning && secondsLeft > 0) {
      interval = setInterval(() => {
        setSecondsLeft((sec) => sec - 1);
      }, 1000);
    } else if (secondsLeft === 0 && isRunning) {
      setIsRunning(false);
      alert('¡Tiempo cumplido! El arroz está listo para reposar.');
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, secondsLeft]);

  const toggleStep = (stepNum: number) => {
    setCompletedSteps((prev) => ({ ...prev, [stepNum]: !prev[stepNum] }));
  };

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;

  return (
    <section className="bg-white rounded-2xl p-6 md:p-8 shadow-md border border-slate-200">
      <div className="flex items-center gap-3 mb-2">
        <Flame className="w-7 h-7 text-brand-blue" />
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-brand-navy">
          Paso a Paso: Elaboración de la Paella
        </h2>
      </div>
      <p className="text-slate-600 mb-6">
        Seguí estos pasos en orden. Marcá los pasos completados para llevar el control de la cocina.
      </p>

      {/* Timer Widget */}
      <div className="bg-gradient-to-br from-brand-navy to-slate-800 text-white rounded-xl p-6 mb-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
        <div>
          <h3 className="font-bold text-lg flex items-center gap-2 mb-1">
            ⏱️ Temporizador de Cocción (18 min)
          </h3>
          <p className="text-sm text-slate-300">
            Usalo durante la cocción del arroz para controlar el tiempo perfecto.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="font-mono text-4xl md:text-5xl font-bold bg-black/30 px-5 py-2 rounded-xl tracking-wider text-brand-gold">
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </div>

          <div className="flex gap-2">
            {!isRunning ? (
              <button
                onClick={() => setIsRunning(true)}
                className="bg-brand-gold text-brand-navy p-3 rounded-xl font-bold hover:bg-amber-400 transition-colors"
                title="Iniciar"
              >
                <Play className="w-5 h-5 fill-current" />
              </button>
            ) : (
              <button
                onClick={() => setIsRunning(false)}
                className="bg-brand-blue text-white p-3 rounded-xl font-bold hover:bg-sky-500 transition-colors"
                title="Pausar"
              >
                <Pause className="w-5 h-5 fill-current" />
              </button>
            )}
            <button
              onClick={() => {
                setIsRunning(false);
                setSecondsLeft(18 * 60);
              }}
              className="bg-white/10 text-white p-3 rounded-xl font-bold hover:bg-white/20 transition-colors border border-white/10"
              title="Resetear"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Steps List */}
      <div className="space-y-4">
        {steps.map((item) => {
          const isDone = completedSteps[item.step] || false;
          return (
            <div
              key={item.step}
              onClick={() => toggleStep(item.step)}
              className={`p-5 rounded-xl border cursor-pointer transition-all duration-200 flex gap-4 ${
                isDone
                  ? 'bg-emerald-50/60 border-emerald-300'
                  : 'bg-slate-50 border-slate-200 hover:border-brand-blue'
              }`}
            >
              <div className="pt-0.5">
                <CheckCircle2
                  className={`w-6 h-6 transition-colors ${
                    isDone ? 'text-emerald-600 fill-emerald-100' : 'text-slate-300'
                  }`}
                />
              </div>

              <div>
                <span className="text-xs uppercase font-bold tracking-wider text-brand-blue">
                  Paso {item.step}
                </span>
                <h3
                  className={`font-bold text-lg mb-2 ${
                    isDone ? 'text-emerald-900 line-through' : 'text-brand-navy'
                  }`}
                >
                  {item.title}
                </h3>
                <p className={`text-sm leading-relaxed ${isDone ? 'text-emerald-700' : 'text-slate-700'}`}>
                  {item.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
