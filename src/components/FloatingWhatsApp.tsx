import React, { useState } from 'react';
import { X, Send, Sparkles, AlertCircle, MessageCircle } from 'lucide-react';
import { CLINIC_INFO } from '../data/dentalData';

export const FloatingWhatsApp: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const quickMessages = [
    { label: '📅 Agendar una Valoración', text: 'Hola, deseo agendar una cita de valoración en Cielo Dental.' },
    { label: '🦷 Ortodoncia Invisible', text: 'Hola, quisiera información sobre los alineadores invisibles CieloClear.' },
    { label: '🚨 Urgencia Dental 24/7', text: '¡Hola! Tengo una urgencia dental y necesito atención inmediata.' },
    { label: '✨ Blanqueamiento LED', text: 'Hola, me gustaría consultar la oferta de blanqueamiento dental.' },
  ];

  const handleSendCustom = (text: string) => {
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/593991952889?text=${encoded}`, '_blank');
  };

  return (
    <div className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-40 flex flex-col items-end">
      
      {/* Quick Chat Popover Window */}
      {isOpen && (
        <div className="mb-4 w-80 sm:w-88 bg-white rounded-3xl shadow-2xl border border-sky-100 overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-300">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-[#005A9C] via-[#00BFFF] to-sky-400 p-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center font-bold text-lg">
                  😁
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-white rounded-full animate-pulse" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-base leading-tight">Atención Cielo Dental</h4>
                <p className="text-xs text-sky-100 flex items-center gap-1">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-300" />
                  En línea ahora • Respuestas en 3 min
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-full hover:bg-white/20 transition-colors text-white"
              aria-label="Cerrar chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="p-4 bg-slate-50 space-y-3 max-h-80 overflow-y-auto">
            <div className="bg-white p-3.5 rounded-2xl shadow-xs border border-slate-100 text-xs text-slate-700 space-y-1">
              <p className="font-semibold text-[#005A9C]">¡Hola! 👋 Bienvenido a Cielo Dental.</p>
              <p>¿En qué podemos ayudarte hoy? Selecciona una opción rápida para hablar directamente por WhatsApp:</p>
            </div>

            <div className="space-y-2 pt-1">
              {quickMessages.map((msg, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendCustom(msg.text)}
                  className="w-full text-left p-2.5 rounded-xl bg-white hover:bg-sky-50 border border-slate-200/70 hover:border-sky-300 text-xs font-medium text-slate-700 hover:text-[#005A9C] transition-all flex items-center justify-between group shadow-xs"
                >
                  <span>{msg.label}</span>
                  <Send className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#00BFFF] transition-colors" />
                </button>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="p-3 bg-white border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
            <span>Powered by WhatsApp Direct</span>
            <span className="text-emerald-600 font-semibold">Respuesta Garantizada</span>
          </div>
        </div>
      )}

      {/* Main Floating Trigger Button */}
      <div className="relative group">
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white z-10 animate-ping" />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white z-10" />

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center shadow-2xl shadow-emerald-500/50 hover:scale-105 active:scale-95 transition-all duration-300 group"
          aria-label="Contactar por WhatsApp"
        >
          <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
          </svg>
        </button>

        {/* Hover Label Tooltip */}
        {!isOpen && (
          <div className="absolute right-16 top-2 hidden sm:flex items-center bg-slate-900 text-white text-xs font-semibold px-3 py-1.5 rounded-xl shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
            <span>¿Escribir por WhatsApp?</span>
          </div>
        )}
      </div>

    </div>
  );
};
