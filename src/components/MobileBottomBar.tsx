import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Sparkles, Users, Award, Phone, Calendar } from 'lucide-react';
import { CLINIC_INFO } from '../data/dentalData';

interface MobileBottomBarProps {
  onOpenAppointment: () => void;
}

export const MobileBottomBar: React.FC<MobileBottomBarProps> = ({ onOpenAppointment }) => {
  const location = useLocation();

  const navItems = [
    { label: 'Inicio', path: '/', icon: Home },
    { label: 'Servicios', path: '/especialidades', icon: Sparkles },
    { label: 'Nosotros', path: '/nosotros', icon: Users },
    { label: 'Resultados', path: '/resultados', icon: Award },
    { label: 'Contacto', path: '/contacto', icon: Phone },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-slate-200/80 px-2 py-1.5 shadow-2xl flex items-center justify-around">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = location.pathname === item.path;

        return (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center justify-center px-2 py-1 rounded-xl transition-all ${
              isActive
                ? 'text-[#005A9C] font-bold scale-105'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Icon className={`w-5 h-5 ${isActive ? 'text-[#00BFFF]' : 'text-slate-400'}`} />
            <span className="text-[10px] mt-0.5 tracking-tight">{item.label}</span>
          </Link>
        );
      })}

      <button
        onClick={onOpenAppointment}
        className="flex flex-col items-center justify-center px-2 py-1 text-emerald-600 font-bold"
        aria-label="Cita WhatsApp"
      >
        <div className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-md animate-pulse">
          <Calendar className="w-4 h-4" />
        </div>
        <span className="text-[10px] text-emerald-700 mt-0.5 font-bold">Cita</span>
      </button>
    </div>
  );
};
