import React, { useState } from 'react';
import { CLINIC_INFO, FAQS } from '../data/dentalData';
import { EmergencyBanner } from '../components/EmergencyBanner';
import { Phone, Mail, MapPin, Clock, Send, AlertCircle, HelpCircle, ChevronDown, ChevronUp, Navigation, Car, ShieldCheck } from 'lucide-react';

interface ContactPageProps {
  onOpenAppointment: (specialtyName?: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onOpenAppointment }) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('Valoración General');
  const [message, setMessage] = useState('');
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const formattedMessage = `📩 *CONSULTA DESDE LA WEB CIELO DENTAL*
----------------------------------
👤 *Nombre:* ${fullName || 'No provisto'}
📞 *Teléfono:* ${phone || 'No provisto'}
📧 *Email:* ${email || 'No provisto'}
🦷 *Servicio:* ${service}
📝 *Mensaje:* ${message || 'Sin observaciones adicionales'}
----------------------------------`;

    const whatsappUrl = `https://wa.me/593991952889?text=${encodeURIComponent(formattedMessage)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="pt-20 sm:pt-28 pb-16 space-y-16">
      
      {/* Header */}
      <section className="bg-gradient-to-b from-sky-50/80 to-[#FDFDFD] py-12 border-b border-sky-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-[#005A9C] bg-white px-3.5 py-1 rounded-full border border-sky-200 shadow-xs">
            Atención al Paciente & Citas
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-slate-900">
            Contáctanos en <span className="text-[#00BFFF]">Cielo Dental</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto">
            Estamos listos para responder tus dudas, coordinar tu valoración inicial o atender cualquier urgencia dental las 24 horas del día.
          </p>
        </div>
      </section>

      {/* Main Grid: Form + Info Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Phone Card */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-md flex items-start gap-4">
              <div className="p-3.5 rounded-2xl bg-sky-50 text-[#00BFFF] border border-sky-100">
                <Phone className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="font-heading font-bold text-slate-900 text-base">Teléfonos de Atención</h4>
                <p className="text-xs text-slate-500">Citas regulares y consultas administrativas:</p>
                <a href={`tel:${CLINIC_INFO.phone}`} className="block font-extrabold text-[#005A9C] text-sm hover:underline">
                  {CLINIC_INFO.phoneDisplay}
                </a>
                <p className="text-[11px] text-red-600 font-bold mt-1">
                  🚨 Emergencias 24/7: {CLINIC_INFO.emergencyPhone}
                </p>
              </div>
            </div>

            {/* Address Card */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-md flex items-start gap-4">
              <div className="p-3.5 rounded-2xl bg-sky-50 text-[#00BFFF] border border-sky-100">
                <MapPin className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="font-heading font-bold text-slate-900 text-base">Ubicación de la Clínica</h4>
                <p className="text-xs text-slate-600">{CLINIC_INFO.address}</p>
                <p className="text-xs font-semibold text-slate-800">{CLINIC_INFO.city}</p>
                <span className="inline-block mt-2 text-[11px] text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full font-bold border border-emerald-200">
                  🅿️ Estacionamiento Privado Gratuito para Pacientes
                </span>
              </div>
            </div>

            {/* Hours Card */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-md flex items-start gap-4">
              <div className="p-3.5 rounded-2xl bg-sky-50 text-[#00BFFF] border border-sky-100">
                <Clock className="w-6 h-6" />
              </div>
              <div className="space-y-1 text-xs text-slate-600">
                <h4 className="font-heading font-bold text-slate-900 text-base">Horarios de Atención</h4>
                <p>• {CLINIC_INFO.schedule.weekdays}</p>
                <p>• {CLINIC_INFO.schedule.saturdays}</p>
                <p className="text-red-600 font-bold pt-1">• {CLINIC_INFO.schedule.emergencies}</p>
              </div>
            </div>

          </div>

          {/* Right Form */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-slate-200/80 shadow-xl space-y-6">
            <div className="space-y-1">
              <span className="text-xs font-bold uppercase text-[#00BFFF]">Formulario Directo</span>
              <h3 className="font-heading font-extrabold text-2xl text-slate-900">Envíanos un Mensaje</h3>
              <p className="text-xs text-slate-500">Recibe respuesta inmediata en tu celular por WhatsApp.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nombre Completo *</label>
                  <input
                    type="text"
                    required
                    placeholder="Tu nombre"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#00BFFF] focus:ring-2 focus:ring-sky-100"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Teléfono / WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    placeholder="Ej. +593 99 123 4567"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#00BFFF] focus:ring-2 focus:ring-sky-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Correo Electrónico</label>
                  <input
                    type="email"
                    placeholder="correo@ejemplo.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#00BFFF] focus:ring-2 focus:ring-sky-100"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Servicio de Interés</label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#00BFFF] focus:ring-2 focus:ring-sky-100 bg-white"
                  >
                    <option value="Valoración General">Valoración General / Limpieza</option>
                    <option value="Ortodoncia Invisible">Ortodoncia Invisible CieloClear</option>
                    <option value="Implantes Dentales">Implantes & Prótesis</option>
                    <option value="Blanqueamiento LED">Blanqueamiento LED</option>
                    <option value="Endodoncia Microscópica">Endodoncia Microscópica</option>
                    <option value="Odontopediatría">Odontopediatría Infantil</option>
                    <option value="Urgencia Dental 24/7">Urgencia Dental 24/7</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Mensaje o Detalle del Caso</label>
                <textarea
                  rows={4}
                  placeholder="Escribe aquí tu consulta o duda..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#00BFFF] focus:ring-2 focus:ring-sky-100 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm shadow-lg shadow-emerald-500/30 transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Enviar Consulta por WhatsApp</span>
              </button>
            </form>
          </div>

        </div>
      </section>

      {/* Simulated Interactive Map */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl relative">
          <div className="p-6 bg-slate-800/90 text-white flex flex-wrap items-center justify-between gap-4 border-b border-slate-700">
            <div className="flex items-center gap-3">
              <Navigation className="w-6 h-6 text-[#00BFFF]" />
              <div>
                <h3 className="font-heading font-bold text-base">Mapa & Cómo Llegar a Cielo Dental</h3>
                <p className="text-xs text-slate-400">Edificio Cielo Tower, Piso 3 — Av. Las Palmas 405 y Calle Los Laureles</p>
              </div>
            </div>

            <a
              href={`https://maps.google.com/?q=${encodeURIComponent('Av. Las Palmas 405, Quito')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#00BFFF] hover:bg-[#005A9C] text-white font-bold text-xs px-5 py-2.5 rounded-full transition-all"
            >
              Abrir en Google Maps GPS 🗺️
            </a>
          </div>

          {/* Interactive Visual Map Representation */}
          <div className="relative h-80 bg-slate-800 flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px] opacity-20" />
            
            <div className="relative z-10 text-center space-y-3 bg-slate-900/90 p-6 rounded-3xl border border-sky-500/40 backdrop-blur-md shadow-2xl max-w-md mx-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#005A9C] to-[#00BFFF] text-white flex items-center justify-center mx-auto shadow-lg shadow-sky-500/30 animate-bounce">
                <MapPin className="w-7 h-7" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-white text-lg">Cielo Dental - Edificio Cielo Tower</h4>
                <p className="text-xs text-sky-200 mt-1">Quito, Ecuador</p>
              </div>
              <p className="text-[11px] text-slate-400">
                Acceso por ascensor principal. Servicio de Valet Parking y parqueadero privado subterráneo gratuito para pacientes de la clínica.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <EmergencyBanner onOpenAppointment={onOpenAppointment} />
      </section>

      {/* FAQs */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2 mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-[#005A9C]">Preguntas de Contacto</span>
          <h2 className="font-heading font-extrabold text-3xl text-slate-900">¿Tienes Alguna Otra Duda?</h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs transition-all"
              >
                <button
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-slate-800 text-sm hover:text-[#005A9C]"
                >
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#00BFFF] shrink-0" />
                    <span>{faq.question}</span>
                  </span>
                  {isOpen ? <ChevronUp className="w-5 h-5 text-[#00BFFF]" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-0 text-xs text-slate-600 leading-relaxed border-t border-slate-100">
                    <p className="mt-2">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
};
