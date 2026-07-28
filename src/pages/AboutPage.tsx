import React, { useState } from 'react';
import { DOCTORS, CLINIC_FACILITIES, CLINIC_INFO } from '../data/dentalData';
import { Sparkles, Award, ShieldCheck, Heart, CheckCircle2, Calendar, Phone, Globe, X } from 'lucide-react';

interface AboutPageProps {
  onOpenAppointment: (specialtyName?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenAppointment }) => {
  const [selectedFacilityImg, setSelectedFacilityImg] = useState<string | null>(null);

  return (
    <div className="pt-20 sm:pt-28 pb-16 space-y-16">
      
      {/* Hero */}
      <section className="bg-gradient-to-b from-sky-50/80 to-[#FDFDFD] py-12 border-b border-sky-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-[#005A9C] bg-white px-3.5 py-1 rounded-full border border-sky-200 shadow-xs">
            Excelencia en Salud Odontológica
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-slate-900">
            Conoce a Nuestro <span className="text-[#00BFFF]">Equipo de Elite</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            En Cielo Dental combinamos la pasión por el detalle, la calidez humana y la mejor tecnología alemana y norteamericana para transformar vidas a través de la sonrisa.
          </p>
        </div>
      </section>

      {/* Philosophy & Message */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-100 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-5 relative">
            <img
              src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=800&auto=format&fit=crop"
              alt="Dr. Carlos Mendoza - Director Médico"
              className="w-full h-80 lg:h-[420px] object-cover rounded-2xl shadow-lg"
            />
            <div className="absolute bottom-4 left-4 right-4 glass-card p-4 rounded-xl text-xs space-y-0.5">
              <p className="font-bold text-slate-800 text-sm">Dr. Carlos Mendoza Cielo</p>
              <p className="text-[#005A9C] font-semibold">Director Médico y Fundador</p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs font-bold uppercase tracking-wider text-[#00BFFF]">Nuestra Filosofía</span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900">
              "La tecnología no reemplaza el toque humano, la potencia."
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Fundamos Cielo Dental con la visión de erradicar el miedo al odontólogo. Creemos que la salud oral de alta tecnología debe ser transparente, indolora y accesible, tratándote siempre con la empatía que merece un miembro de la familia.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-sky-50/60 p-4 rounded-2xl border border-sky-100 space-y-1">
                <p className="font-bold text-slate-800 text-xs text-[#005A9C]">🎯 Nuestra Misión</p>
                <p className="text-xs text-slate-600">Ofrecer diagnósticos 3D sin margen de error y tratamientos sin dolor que devuelvan la confianza a nuestros pacientes.</p>
              </div>

              <div className="bg-sky-50/60 p-4 rounded-2xl border border-sky-100 space-y-1">
                <p className="font-bold text-slate-800 text-xs text-[#005A9C]">🌟 Nuestra Visión</p>
                <p className="text-xs text-slate-600">Ser el centro referente regional en odontología digital, ortodoncia invisible y rehabilitación sobre implantes.</p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Doctor Profiles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-[#00BFFF] bg-sky-50 px-3.5 py-1 rounded-full border border-sky-200">
            Cuerpo Médico
          </span>
          <h2 className="font-heading font-extrabold text-3xl text-slate-900">Especialistas Certificados</h2>
          <p className="text-slate-600 text-sm">Formación continua en las mejores universidades del mundo.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {DOCTORS.map((doc) => (
            <div
              key={doc.id}
              className="bg-white rounded-3xl overflow-hidden shadow-md border border-slate-100 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={doc.image}
                    alt={doc.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-xs text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                    {doc.experienceYears} años exp.
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#00BFFF]">{doc.specialty}</span>
                    <h3 className="font-heading font-bold text-slate-900 text-base">{doc.name}</h3>
                    <p className="text-xs text-slate-500 font-medium">{doc.title}</p>
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {doc.bio}
                  </p>

                  <div className="pt-2 border-t border-slate-100 space-y-1 text-[11px] text-slate-500">
                    <p className="font-semibold text-slate-700">Títulos y Credenciales:</p>
                    {doc.credentials.map((cred, idx) => (
                      <p key={idx} className="flex items-center gap-1.5 truncate">
                        <CheckCircle2 className="w-3 h-3 text-[#00BFFF] shrink-0" />
                        <span className="truncate">{cred}</span>
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-5 pt-0">
                <button
                  onClick={() => onOpenAppointment(`Consulta con ${doc.name}`)}
                  className="w-full bg-sky-50 hover:bg-[#00BFFF] text-[#005A9C] hover:text-white font-bold text-xs py-2.5 rounded-xl transition-all"
                >
                  Agendar Cita con el Doctor
                </button>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* Facilities & Virtual Tour */}
      <section className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-[#00BFFF] bg-slate-800 px-3.5 py-1 rounded-full border border-slate-700">
              Instalaciones 5 Estrellas
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white">
              Tour Virtual por Nuestras Instalaciones
            </h2>
            <p className="text-slate-400 text-sm">
              Espacios esterilizados bajo norma ISO hospitalaria, ambiente relajante con musicoterapia y la más alta tecnología dental.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CLINIC_FACILITIES.map((fac, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedFacilityImg(fac.image)}
                className="bg-slate-800/80 rounded-3xl overflow-hidden border border-slate-700/80 hover:border-[#00BFFF] transition-all cursor-pointer group space-y-3 p-4"
              >
                <div className="relative h-48 rounded-2xl overflow-hidden">
                  <img
                    src={fac.image}
                    alt={fac.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-slate-950/0 transition-colors" />
                  <span className="absolute bottom-3 right-3 bg-slate-900/80 text-white text-[10px] px-2 py-1 rounded-full">
                    Ampliar 🔍
                  </span>
                </div>

                <div>
                  <h4 className="font-bold text-sm text-white">{fac.title}</h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">{fac.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Image Modal Lightbox */}
      {selectedFacilityImg && (
        <div 
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedFacilityImg(null)}
        >
          <div className="relative max-w-4xl w-full bg-slate-900 rounded-3xl overflow-hidden shadow-2xl p-2 border border-slate-700">
            <button
              onClick={() => setSelectedFacilityImg(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-950/80 text-white hover:bg-red-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <img
              src={selectedFacilityImg}
              alt="Instalación Cielo Dental"
              className="w-full max-h-[80vh] object-contain rounded-2xl"
            />
          </div>
        </div>
      )}

    </div>
  );
};
