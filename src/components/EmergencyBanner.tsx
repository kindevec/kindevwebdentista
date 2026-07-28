import React from 'react';
import { AlertCircle, Phone, ArrowRight, ShieldAlert, Clock } from 'lucide-react';
import { CLINIC_INFO } from '../data/dentalData';

interface EmergencyBannerProps {
  onOpenAppointment: (specialtyName?: string) => void;
}

export const EmergencyBanner: React.FC<EmergencyBannerProps> = ({ onOpenAppointment }) => {
  return (
    <div className="bg-gradient-to-r from-red-600 via-rose-600 to-red-700 text-white rounded-3xl p-6 sm:p-10 shadow-xl shadow-red-900/20 relative overflow-hidden my-8">
      {/* Background Decorative Element */}
      <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />

      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6">
        
        <div className="space-y-3 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider text-white border border-white/30">
            <span className="w-2 h-2 rounded-full bg-white animate-ping" />
            Servicio de Guardia Prioritaria 24 Hours
          </div>

          <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
            ¿Dolor Dental Insoportable o Diente Fracturado?
          </h3>

          <p className="text-red-100 text-sm max-w-2xl leading-relaxed">
            No esperes a que empeore. Nuestro equipo de odontólogos de urgencia está listo para atenderte inmediatamente en consulta, aliviar el dolor en la primera hora y salvar tu pieza dental.
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-red-100 pt-1">
            <span className="flex items-center gap-1.5 font-medium">
              <Clock className="w-4 h-4 text-white" />
              Atención 24/7 los 365 días
            </span>
            <span className="flex items-center gap-1.5 font-medium">
              <ShieldAlert className="w-4 h-4 text-white" />
              Anestesia Computarizada Inmediata
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
          <a
            href={`tel:${CLINIC_INFO.emergencyPhone}`}
            className="w-full sm:w-auto bg-white hover:bg-slate-100 text-red-600 font-extrabold text-base px-6 py-3.5 rounded-2xl shadow-xl transition-all flex items-center justify-center gap-2 transform hover:-translate-y-0.5"
          >
            <Phone className="w-5 h-5 animate-bounce" />
            <span>{CLINIC_INFO.phoneDisplay}</span>
          </a>

          <button
            onClick={() => onOpenAppointment('Urgencias 24/7')}
            className="w-full sm:w-auto bg-slate-900 hover:bg-slate-950 text-white font-bold text-sm px-6 py-3.5 rounded-2xl transition-all flex items-center justify-center gap-2 border border-white/10"
          >
            <span>Urgencia por WhatsApp</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
