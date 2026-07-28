import React, { useState } from 'react';
import { SPECIALTIES } from '../data/dentalData';
import { Sparkles, CheckCircle2, Clock, ShieldCheck, HeartHandshake, ArrowRight, Calendar, AlertCircle } from 'lucide-react';

interface SpecialtiesPageProps {
  onOpenAppointment: (specialtyName?: string) => void;
}

export const SpecialtiesPage: React.FC<SpecialtiesPageProps> = ({ onOpenAppointment }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'Todas las Especialidades' },
    { id: 'ortodoncia', label: 'Ortodoncia Invisible' },
    { id: 'implantes', label: 'Implantes & Cirugía' },
    { id: 'blanqueamiento', label: 'Blanqueamiento & Estética' },
    { id: 'endodoncia', label: 'Endodoncia Microscópica' },
    { id: 'odontopediatria', label: 'Odontopediatría Kids' },
    { id: 'emergencias', label: 'Urgencias 24/7' },
  ];

  const filteredSpecialties = selectedCategory === 'all'
    ? SPECIALTIES
    : SPECIALTIES.filter(s => s.id === selectedCategory);

  return (
    <div className="pt-20 sm:pt-28 pb-16 space-y-12">
      
      {/* Header Hero */}
      <section className="bg-gradient-to-b from-sky-50/80 to-[#FDFDFD] py-12 border-b border-sky-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-[#005A9C] bg-white px-3.5 py-1 rounded-full border border-sky-200 shadow-xs">
            Tratamientos Odontológicos Integrales
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-slate-900">
            Nuestras <span className="text-[#00BFFF]">Especialidades</span> Médicas
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Cada especialidad está dirigida por doctores certificados con posgrado internacional y equipada con escáneres 3D y tecnología indolora.
          </p>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-[#005A9C] text-white shadow-md shadow-sky-900/20'
                    : 'bg-white text-slate-600 hover:bg-sky-50 border border-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Specialties Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {filteredSpecialties.map((spec, index) => (
          <div
            key={spec.id}
            className={`bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-100 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 p-6 sm:p-8 hover:border-sky-300 transition-all ${
              index % 2 === 1 ? 'lg:flex-row-reverse' : ''
            }`}
          >
            {/* Image Col */}
            <div className={`lg:col-span-5 relative rounded-2xl overflow-hidden h-72 lg:h-96 shadow-md ${
              index % 2 === 1 ? 'lg:order-2' : 'lg:order-1'
            }`}>
              <img
                src={spec.heroImage}
                alt={spec.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full">
                ⏱️ {spec.duration}
              </div>
            </div>

            {/* Info Col */}
            <div className={`lg:col-span-7 space-y-5 ${
              index % 2 === 1 ? 'lg:order-1' : 'lg:order-2'
            }`}>
              <div className="space-y-2">
                <span className="text-xs font-bold text-[#00BFFF] uppercase tracking-wider">Especialidad Certificada</span>
                <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900">{spec.title}</h2>
                <p className="text-slate-600 text-sm leading-relaxed">{spec.fullDesc}</p>
              </div>

              {/* Grid of Included Procedures */}
              <div className="space-y-2">
                <h4 className="font-heading font-bold text-slate-800 text-sm">Procedimientos Incluidos:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {spec.procedures.map((proc, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-slate-700 bg-sky-50/60 px-3 py-2 rounded-xl border border-sky-100">
                      <CheckCircle2 className="w-4 h-4 text-[#00BFFF] shrink-0" />
                      <span className="font-medium">{proc}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommended For */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 text-xs space-y-1">
                <p className="font-bold text-slate-800">💡 Indicado especialmente para:</p>
                <p className="text-slate-600">{spec.recommendedFor}</p>
              </div>

              {/* CTA Action */}
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => onOpenAppointment(spec.title)}
                  className="bg-gradient-to-r from-[#00BFFF] to-[#005A9C] text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-full shadow-md shadow-sky-300 hover:shadow-lg transition-all flex items-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Agendar Cita para {spec.title}</span>
                </button>

                <a
                  href={`https://wa.me/593991952889?text=Hola,%20quisiera%20consultar%20el%20precio%20y%20detalles%20de%20${encodeURIComponent(spec.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs sm:text-sm px-5 py-3.5 rounded-full shadow-xs transition-all flex items-center gap-2"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/>
                  </svg>
                  <span>Consultar Costo por WhatsApp</span>
                </a>
              </div>

            </div>
          </div>
        ))}
      </section>

      {/* Process Timeline */}
      <section className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center space-y-3 max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#00BFFF] bg-slate-800 px-3.5 py-1 rounded-full border border-slate-700">
              Paso a Paso
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white">
              Tu Experiencia Digital en Cielo Dental
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            
            <div className="bg-slate-800/60 p-6 rounded-3xl border border-slate-700 space-y-3 relative">
              <span className="w-8 h-8 rounded-full bg-[#00BFFF] text-white font-extrabold text-sm flex items-center justify-center">1</span>
              <h3 className="font-bold text-lg text-white">Escaneo 3D iTero</h3>
              <p className="text-xs text-slate-400">Captura tridimensional instantánea sin impresiones de yeso ni arcadas molestas.</p>
            </div>

            <div className="bg-slate-800/60 p-6 rounded-3xl border border-slate-700 space-y-3 relative">
              <span className="w-8 h-8 rounded-full bg-[#00BFFF] text-white font-extrabold text-sm flex items-center justify-center">2</span>
              <h3 className="font-bold text-lg text-white">Diagnóstico Digital</h3>
              <p className="text-xs text-slate-400">Revisas el plan de tratamiento en pantalla 4K junto al especialista antes de iniciar.</p>
            </div>

            <div className="bg-slate-800/60 p-6 rounded-3xl border border-slate-700 space-y-3 relative">
              <span className="w-8 h-8 rounded-full bg-[#00BFFF] text-white font-extrabold text-sm flex items-center justify-center">3</span>
              <h3 className="font-bold text-lg text-white">Tratamiento Indoloro</h3>
              <p className="text-xs text-slate-400">Anestesia computarizada o sedación consciente en un ambiente libre de ansiedad.</p>
            </div>

            <div className="bg-slate-800/60 p-6 rounded-3xl border border-slate-700 space-y-3 relative">
              <span className="w-8 h-8 rounded-full bg-emerald-500 text-white font-extrabold text-sm flex items-center justify-center">4</span>
              <h3 className="font-bold text-lg text-white">Sonrisa Perfecta</h3>
              <p className="text-xs text-slate-400">Resultados estéticos de larga duración respaldados por certificados de garantía escrita.</p>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
};
