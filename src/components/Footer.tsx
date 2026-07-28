import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Phone, Mail, MapPin, Clock, ShieldCheck, Heart, ArrowUpRight } from 'lucide-react';
import { CLINIC_INFO, SPECIALTIES } from '../data/dentalData';

interface FooterProps {
  onOpenAppointment: (specialtyName?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAppointment }) => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800 relative overflow-hidden">
      {/* Background Accent Glows */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#00BFFF]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-sky-900/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Emergency CTA Strip inside Footer */}
        <div className="bg-gradient-to-r from-slate-800 via-slate-800 to-sky-950/80 rounded-3xl p-6 md:p-8 mb-12 border border-sky-900/30 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-1 text-center md:text-left">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#00BFFF] bg-sky-950 px-3 py-1 rounded-full border border-sky-800/50">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
              Atención Inmediata 24/7
            </span>
            <h3 className="text-xl md:text-2xl font-heading font-bold text-white">¿Tienes una Urgencia Dental o Dolor Agudo?</h3>
            <p className="text-slate-400 text-sm">Atendemos inmediatamente traumatismos, dolor insoportable y fracturas dentales.</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={`tel:${CLINIC_INFO.emergencyPhone}`}
              className="bg-red-600 hover:bg-red-700 text-white font-semibold text-sm px-6 py-3 rounded-full shadow-lg shadow-red-900/30 transition-all flex items-center gap-2 transform hover:-translate-y-0.5"
            >
              <Phone className="w-4 h-4 animate-bounce" />
              <span>Llamar Urgencia: {CLINIC_INFO.phoneDisplay}</span>
            </a>
            <button
              onClick={() => onOpenAppointment('Urgencias 24/7')}
              className="bg-sky-500 hover:bg-sky-600 text-slate-950 font-bold text-sm px-6 py-3 rounded-full transition-all flex items-center gap-2"
            >
              <span>Agendar Valoración</span>
            </button>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand & Mission */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#005A9C] to-[#00BFFF] flex items-center justify-center text-white shadow-md shadow-sky-900/50">
                <Sparkles className="w-6 h-6" />
              </div>
              <span className="font-heading font-extrabold text-2xl tracking-tight text-white">
                Cielo<span className="text-[#00BFFF]">Dental</span>
              </span>
            </Link>

            <p className="text-slate-400 text-sm leading-relaxed">
              Clínica odontológica de alta tecnología. Combinamos diagnósticos 3D por tomografía, alineación digital invisible y tratamientos sin dolor para transformar tu sonrisa con confianza.
            </p>

            {/* Official Social Media Logos */}
            <div className="pt-2 flex items-center gap-3">
              {/* WhatsApp */}
              <a 
                href={CLINIC_INFO.whatsappUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-emerald-600 text-slate-300 hover:text-white flex items-center justify-center transition-all border border-slate-700/60 shadow-xs"
                aria-label="WhatsApp Cielo Dental"
                title="Escríbenos por WhatsApp"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                </svg>
              </a>

              {/* Facebook */}
              <a 
                href={CLINIC_INFO.facebookUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-[#1877F2] text-slate-300 hover:text-white flex items-center justify-center transition-all border border-slate-700/60 shadow-xs"
                aria-label="Facebook Kindev"
                title="Facebook Kindev"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>

              {/* Instagram */}
              <a 
                href={CLINIC_INFO.instagramUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-pink-600 text-slate-300 hover:text-white flex items-center justify-center transition-all border border-slate-700/60 shadow-xs"
                aria-label="Instagram Kindev"
                title="Instagram Kindev"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Col 2: Especialidades */}
          <div className="space-y-3">
            <h4 className="text-white font-heading font-semibold text-base tracking-wide border-l-2 border-[#00BFFF] pl-3">Especialidades</h4>
            <ul className="space-y-2 text-sm">
              {SPECIALTIES.map((spec) => (
                <li key={spec.id}>
                  <Link 
                    to="/especialidades" 
                    className="hover:text-[#00BFFF] transition-colors flex items-center justify-between group"
                  >
                    <span>{spec.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-[#00BFFF]" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Enlaces Rápidos */}
          <div className="space-y-3">
            <h4 className="text-white font-heading font-semibold text-base tracking-wide border-l-2 border-[#00BFFF] pl-3">Nuestra Clínica</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-[#00BFFF] transition-colors">Inicio & Presentación</Link>
              </li>
              <li>
                <Link to="/nosotros" className="hover:text-[#00BFFF] transition-colors">Equipo Médico & Doctores</Link>
              </li>
              <li>
                <Link to="/nosotros" className="hover:text-[#00BFFF] transition-colors">Tecnología e Instalaciones</Link>
              </li>
              <li>
                <Link to="/resultados" className="hover:text-[#00BFFF] transition-colors">Casos Antes y Después</Link>
              </li>
              <li>
                <Link to="/contacto" className="hover:text-[#00BFFF] transition-colors">Ubicación y Horarios</Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contacto Directo */}
          <div className="space-y-3">
            <h4 className="text-white font-heading font-semibold text-base tracking-wide border-l-2 border-[#00BFFF] pl-3">Contacto & Citas</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#00BFFF] shrink-0 mt-0.5" />
                <span className="text-slate-400">{CLINIC_INFO.address}, {CLINIC_INFO.city}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#00BFFF] shrink-0" />
                <a href={`tel:${CLINIC_INFO.phone}`} className="text-slate-200 hover:text-[#00BFFF] font-medium">{CLINIC_INFO.phoneDisplay}</a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#00BFFF] shrink-0" />
                <a href={`mailto:${CLINIC_INFO.email}`} className="text-slate-400 hover:text-white">{CLINIC_INFO.email}</a>
              </div>
              <div className="flex items-start gap-2.5 pt-1">
                <Clock className="w-4 h-4 text-[#00BFFF] shrink-0 mt-0.5" />
                <div className="text-xs text-slate-400 space-y-0.5">
                  <p>{CLINIC_INFO.schedule.weekdays}</p>
                  <p>{CLINIC_INFO.schedule.saturdays}</p>
                  <p className="text-red-400 font-medium">{CLINIC_INFO.schedule.emergencies}</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Copyright Obligatorio */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p className="font-medium text-slate-400">
            © 2026 Todos los derechos reservados. Desarrollado por Kindev
          </p>
          <div className="flex items-center gap-6 text-slate-400">
            <span>Términos de Servicio</span>
            <span>Política de Privacidad</span>
            <span>Garantía Médica</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
