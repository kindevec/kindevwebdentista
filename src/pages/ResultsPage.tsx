import React, { useState } from 'react';
import { BEFORE_AFTER_CASES } from '../data/dentalData';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { Sparkles, Calendar, Award, CheckCircle2, Star } from 'lucide-react';

interface ResultsPageProps {
  onOpenAppointment: (specialtyName?: string) => void;
}

export const ResultsPage: React.FC<ResultsPageProps> = ({ onOpenAppointment }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'Todos los Casos' },
    { id: 'ortodoncia', label: 'Ortodoncia' },
    { id: 'implantes', label: 'Implantes' },
    { id: 'blanqueamiento', label: 'Blanqueamiento' },
    { id: 'estetica', label: 'Diseño de Sonrisa' },
  ];

  const filteredCases = selectedCategory === 'all'
    ? BEFORE_AFTER_CASES
    : BEFORE_AFTER_CASES.filter(c => c.category === selectedCategory);

  return (
    <div className="pt-20 sm:pt-28 pb-16 space-y-12">
      
      {/* Header */}
      <section className="bg-gradient-to-b from-sky-50/80 to-[#FDFDFD] py-12 border-b border-sky-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-[#005A9C] bg-white px-3.5 py-1 rounded-full border border-sky-200 shadow-xs">
            Casos Clínicos Reales
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-slate-900">
            Galería de <span className="text-[#00BFFF]">Antes y Después</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Explora las transformaciones logradas en nuestros pacientes. Puedes deslizar la barra central para comparar el estado inicial con el resultado final.
          </p>

          {/* Filter Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-[#005A9C] text-white shadow-md'
                    : 'bg-white text-slate-600 hover:bg-sky-50 border border-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid of Sliders */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredCases.map((item) => (
            <BeforeAfterSlider key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* Trust & Guarantee Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-[#005A9C] text-white rounded-3xl p-8 sm:p-12 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 text-amber-400 text-xs font-bold uppercase">
              <Award className="w-4 h-4" />
              <span>Garantía Médica de Satisfacción</span>
            </div>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">
              ¿Quieres un Resultado Así en Tu Sonrisa?
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm max-w-xl">
              Agenda tu escaneo 3D de diagnóstico en Cielo Dental y visualiza la proyección digital de tu nueva sonrisa antes de comenzar.
            </p>
          </div>

          <button
            onClick={() => onOpenAppointment()}
            className="bg-gradient-to-r from-[#00BFFF] to-sky-400 hover:from-sky-400 hover:to-[#00BFFF] text-slate-950 font-extrabold text-sm px-8 py-4 rounded-full shadow-xl transition-all shrink-0"
          >
            Agendar Mi Escaneo 3D
          </button>
        </div>
      </section>

    </div>
  );
};
