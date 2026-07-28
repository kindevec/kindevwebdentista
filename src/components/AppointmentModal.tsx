import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, User, Phone, Sparkles, AlertCircle, CheckCircle, Send } from 'lucide-react';
import { SPECIALTIES, DOCTORS, CLINIC_INFO } from '../data/dentalData';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedSpecialty?: string;
}

export const AppointmentModal: React.FC<AppointmentModalProps> = ({
  isOpen,
  onClose,
  preselectedSpecialty = ''
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [specialty, setSpecialty] = useState(preselectedSpecialty || 'Ortodoncia Invisible & Digital');
  const [doctor, setDoctor] = useState('Cualquier especialista disponible');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('Mañana (08:00 - 12:00)');
  const [isEmergency, setIsEmergency] = useState(false);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (preselectedSpecialty) {
      setSpecialty(preselectedSpecialty);
    }
  }, [preselectedSpecialty]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const emergencyBadge = isEmergency ? '🚨 *SOLICITUD DE URGENCIAS 24/7*' : '📅 *NUEVA RESERVA DE CITA DENTAL*';
    
    const message = `${emergencyBadge}
----------------------------------
👤 *Paciente:* ${fullName || 'No especificado'}
📞 *Teléfono:* ${phone || 'No especificado'}
🦷 *Especialidad:* ${specialty}
👨‍⚕️ *Doctor deseado:* ${doctor}
📆 *Fecha preferida:* ${preferredDate || 'Lo antes posible'}
⏰ *Horario de preferencia:* ${preferredTime}
📝 *Notas / Síntomas:* ${notes || 'Sin observaciones adicionales'}
----------------------------------
_Enviado desde el sitio web oficial de Cielo Dental_`;

    const whatsappUrl = `https://wa.me/593991952889?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-sky-100 flex flex-col animate-in zoom-in-95 duration-200 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#005A9C] via-[#00BFFF] to-sky-400 p-6 text-white rounded-t-3xl relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 text-sky-100 text-xs font-semibold uppercase tracking-wider mb-1">
            <Sparkles className="w-4 h-4" />
            <span>Reserva Inmediata</span>
          </div>
          <h3 className="font-heading font-extrabold text-2xl">Agendar Cita Dental</h3>
          <p className="text-sky-100 text-xs mt-1">
            Completa los detalles y serás redirigido a WhatsApp con tu solicitud pre-diseñada.
          </p>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          {/* Emergency Checkbox */}
          <div className={`p-3.5 rounded-2xl border transition-all flex items-center justify-between cursor-pointer ${
            isEmergency 
              ? 'bg-red-50 border-red-300 text-red-900 shadow-xs' 
              : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
          }`}
          onClick={() => setIsEmergency(!isEmergency)}
          >
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-xl ${isEmergency ? 'bg-red-500 text-white' : 'bg-slate-200 text-slate-600'}`}>
                <AlertCircle className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-sm">¿Es una Emergencia Dental o Dolor Severo?</p>
                <p className="text-xs text-slate-500">Marcar para dar máxima prioridad 24/7 a tu caso.</p>
              </div>
            </div>
            <input
              type="checkbox"
              checked={isEmergency}
              onChange={(e) => setIsEmergency(e.target.checked)}
              className="w-5 h-5 accent-red-600 rounded cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Full Name */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Nombre Completo *</label>
              <div className="relative">
                <User className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                <input
                  type="text"
                  required
                  placeholder="Ej. María Fernanda"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#00BFFF] focus:ring-2 focus:ring-sky-100 transition-all"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Teléfono / WhatsApp *</label>
              <div className="relative">
                <Phone className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                <input
                  type="tel"
                  required
                  placeholder="Ej. +593 99 123 4567"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#00BFFF] focus:ring-2 focus:ring-sky-100 transition-all"
                />
              </div>
            </div>
          </div>

          {/* Specialty */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Especialidad de Interés</label>
            <select
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#00BFFF] focus:ring-2 focus:ring-sky-100 bg-white transition-all"
            >
              {SPECIALTIES.map((s) => (
                <option key={s.id} value={s.title}>{s.title}</option>
              ))}
              <option value="Valoración Dental General">Valoración Dental General / Limpieza</option>
            </select>
          </div>

          {/* Doctor preference */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Preferencia de Doctor</label>
            <select
              value={doctor}
              onChange={(e) => setDoctor(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#00BFFF] focus:ring-2 focus:ring-sky-100 bg-white transition-all"
            >
              <option value="Cualquier especialista disponible">Cualquier especialista disponible (Más rápido)</option>
              {DOCTORS.map((d) => (
                <option key={d.id} value={d.name}>{d.name} ({d.specialty})</option>
              ))}
            </select>
          </div>

          {/* Date and Time preference */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Fecha de Preferencia</label>
              <div className="relative">
                <Calendar className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                <input
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#00BFFF] focus:ring-2 focus:ring-sky-100 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Horario Preferido</label>
              <div className="relative">
                <Clock className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                <select
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#00BFFF] focus:ring-2 focus:ring-sky-100 bg-white transition-all"
                >
                  <option value="Mañana (08:00 - 12:00)">Mañana (08:00 - 12:00)</option>
                  <option value="Tarde (12:00 - 17:00)">Tarde (12:00 - 17:00)</option>
                  <option value="Noche (17:00 - 20:00)">Noche (17:00 - 20:00)</option>
                  <option value="Urgencia Inmediata">Urgencia Inmediata (24/7)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Observaciones o Síntomas (Opcional)</label>
            <textarea
              rows={2}
              placeholder="Ej. Me molesta una muela en el lado derecho al tomar líquidos fríos..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#00BFFF] focus:ring-2 focus:ring-sky-100 transition-all resize-none"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-3.5 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm shadow-xl shadow-emerald-500/30 transition-all flex items-center justify-center gap-2 transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <Send className="w-4 h-4" />
            <span>Confirmar y Enviar por WhatsApp Directo</span>
          </button>

          <p className="text-center text-[11px] text-slate-400">
            🔒 Tus datos están protegidos. No requiere crear cuenta ni contraseña.
          </p>

        </form>
      </div>
    </div>
  );
};
