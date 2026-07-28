import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, Calendar, Phone, ArrowRight, ShieldCheck, Star, 
  CheckCircle2, Clock, MapPin, Award, Activity, AlertCircle, ChevronDown, ChevronUp, Zap, HelpCircle
} from 'lucide-react';
import { CLINIC_INFO, SPECIALTIES, BEFORE_AFTER_CASES, TESTIMONIALS, FAQS, CLINIC_FACILITIES } from '../data/dentalData';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { EmergencyBanner } from '../components/EmergencyBanner';

interface HomePageProps {
  onOpenAppointment: (specialtyName?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenAppointment }) => {
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  return (
    <div className="space-y-16 pb-12">
      
      {/* HERO SECTION */}
      <section className="relative pt-20 sm:pt-28 md:pt-36 pb-16 md:pb-28 overflow-hidden bg-gradient-to-b from-sky-50/70 via-[#FDFDFD] to-[#FDFDFD]">
        
        {/* Decorative background light circles */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-tr from-[#00BFFF]/10 via-sky-200/20 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-white px-4 py-1.5 rounded-full shadow-sm border border-sky-100 text-xs font-bold text-[#005A9C]">
                <Sparkles className="w-4 h-4 text-[#00BFFF] animate-spin" />
                <span>Odontología Digital de Vanguardia & Sin Dolor</span>
              </div>

              {/* Title */}
              <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight leading-[1.15]">
                La Sonrisa que Soñaste con <span className="bg-gradient-to-r from-[#005A9C] via-[#00BFFF] to-sky-400 bg-clip-text text-transparent">Tecnología 3D</span>
              </h1>

              {/* Subtitle */}
              <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed font-sans">
                Especialistas en ortodoncia invisible, implantes de integración rápida, blanqueamiento LED y diseño digital de sonrisa. Diagnóstico 3D preciso y tratamientos 100% indoloros.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
                <button
                  onClick={() => onOpenAppointment()}
                  className="w-full sm:w-auto bg-gradient-to-r from-[#00BFFF] to-[#005A9C] hover:from-[#005A9C] hover:to-[#00BFFF] text-white font-bold text-base px-8 py-4 rounded-full shadow-xl shadow-sky-300/50 hover:shadow-2xl hover:shadow-sky-400/60 transition-all flex items-center justify-center gap-3 transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  <Calendar className="w-5 h-5" />
                  <span>Agendar Cita por WhatsApp</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={`tel:${CLINIC_INFO.emergencyPhone}`}
                  className="w-full sm:w-auto bg-white hover:bg-red-50 text-red-600 font-bold text-base px-6 py-4 rounded-full border-2 border-red-200 hover:border-red-300 shadow-sm transition-all flex items-center justify-center gap-2"
                >
                  <AlertCircle className="w-5 h-5 animate-pulse" />
                  <span>Urgencia 24/7</span>
                </a>
              </div>

              {/* Trust badges */}
              <div className="pt-6 border-t border-slate-200/80 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0 text-left">
                <div>
                  <p className="font-heading font-extrabold text-xl text-slate-900">15.4K+</p>
                  <p className="text-xs text-slate-500 font-medium">Pacientes Felices</p>
                </div>
                <div>
                  <p className="font-heading font-extrabold text-xl text-[#005A9C]">99.4%</p>
                  <p className="text-xs text-slate-500 font-medium">Satisfacción</p>
                </div>
                <div>
                  <p className="font-heading font-extrabold text-xl text-[#00BFFF]">24/7</p>
                  <p className="text-xs text-slate-500 font-medium">Urgencias Med.</p>
                </div>
              </div>

            </div>

            {/* Right Hero Visual */}
            <div className="lg:col-span-5 relative">
              
              {/* Main Image Frame */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-100 group">
                <img
                  src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=1000&auto=format&fit=crop"
                  alt="Sonrisa perfecta Cielo Dental"
                  className="w-full h-[420px] sm:h-[480px] object-cover group-hover:scale-105 transition-transform duration-700"
                />

                {/* Glassmorphism Floating Badge 1 */}
                <div className="absolute top-6 left-6 glass-card p-3.5 rounded-2xl shadow-xl flex items-center gap-3 animate-bounce-slow">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center shadow-md">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-800">Cero Dolor Garantizado</p>
                    <p className="text-[10px] text-slate-500">Anestesia digital de precisión</p>
                  </div>
                </div>

                {/* Glassmorphism Floating Badge 2 */}
                <div className="absolute bottom-6 right-6 glass-card p-4 rounded-2xl shadow-xl space-y-1">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-xs font-bold text-slate-800">4.9 / 5.0 en Reseñas Google</p>
                  <p className="text-[10px] text-slate-500">Basado en +1,200 valoraciones reales</p>
                </div>

              </div>

            </div>

          </div>
        </div>
      </section>

      {/* STATS COUNTER BAR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-[#005A9C] rounded-3xl p-8 text-white shadow-2xl grid grid-cols-2 md:grid-cols-4 gap-8 divide-y md:divide-y-0 md:divide-x divide-slate-700/60">
          
          <div className="text-center pt-4 md:pt-0">
            <p className="font-heading font-extrabold text-3xl sm:text-4xl text-[#00BFFF]">15,400+</p>
            <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1">Pacientes Atendidos</p>
          </div>

          <div className="text-center pt-4 md:pt-0">
            <p className="font-heading font-extrabold text-3xl sm:text-4xl text-[#00BFFF]">14+</p>
            <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1">Años de Trayectoria</p>
          </div>

          <div className="text-center pt-4 md:pt-0">
            <p className="font-heading font-extrabold text-3xl sm:text-4xl text-[#00BFFF]">9</p>
            <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1">Doctores Especialistas</p>
          </div>

          <div className="text-center pt-4 md:pt-0">
            <p className="font-heading font-extrabold text-3xl sm:text-4xl text-emerald-400">100%</p>
            <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1">Tecnología Digital 3D</p>
          </div>

        </div>
      </section>

      {/* SPECIALTIES PREVIEW GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="text-center space-y-3 max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-[#00BFFF] bg-sky-50 px-3.5 py-1 rounded-full border border-sky-200">
            Tratamientos de Elite
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900">
            Nuestras Especialidades Odontológicas
          </h2>
          <p className="text-slate-600 text-sm">
            Diseñamos soluciones personalizadas para la salud y estética de tu boca con la mejor tecnología médica disponible.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SPECIALTIES.map((spec) => (
            <div
              key={spec.id}
              className="bg-white rounded-3xl overflow-hidden shadow-md border border-slate-100 hover:shadow-2xl hover:border-sky-300 transition-all duration-300 flex flex-col group hover:-translate-y-1"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={spec.heroImage}
                  alt={spec.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                
                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-[#005A9C] font-bold text-xs px-3 py-1 rounded-full shadow-md">
                  {spec.duration}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="font-heading font-bold text-xl text-slate-800 group-hover:text-[#005A9C] transition-colors">
                    {spec.title}
                  </h3>
                  <p className="text-slate-600 text-xs leading-relaxed line-clamp-3">
                    {spec.shortDesc}
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Incluye:</p>
                  <ul className="space-y-1">
                    {spec.procedures.slice(0, 2).map((proc, idx) => (
                      <li key={idx} className="text-xs text-slate-700 flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#00BFFF] shrink-0" />
                        <span className="truncate">{proc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 flex items-center justify-between gap-2">
                  <button
                    onClick={() => onOpenAppointment(spec.title)}
                    className="flex-1 bg-sky-50 hover:bg-[#00BFFF] text-[#005A9C] hover:text-white font-bold text-xs py-2.5 px-4 rounded-xl transition-all text-center"
                  >
                    Agendar por WhatsApp
                  </button>
                  <Link
                    to="/especialidades"
                    className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold"
                    title="Ver detalle"
                  >
                    →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/especialidades"
            className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm px-6 py-3 rounded-full transition-all"
          >
            <span>Ver Todas las Especialidades y Precedimientos</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* BEFORE & AFTER SPOTLIGHT */}
      <section className="bg-sky-50/50 py-16 border-y border-sky-100/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center space-y-3 max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#005A9C] bg-white px-3.5 py-1 rounded-full border border-sky-200 shadow-xs">
              Transformaciones Reales
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900">
              Galería Interactiva de Resultados
            </h2>
            <p className="text-slate-600 text-sm">
              Desliza el control para comparar el cambio real en la sonrisa de nuestros pacientes antes y después de su tratamiento.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {BEFORE_AFTER_CASES.slice(0, 2).map((item) => (
              <BeforeAfterSlider key={item.id} item={item} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/resultados"
              className="inline-flex items-center gap-2 bg-[#00BFFF] hover:bg-[#005A9C] text-white font-bold text-sm px-8 py-3.5 rounded-full shadow-md shadow-sky-300 transition-all"
            >
              <span>Explorar Más Casos Clínicos de Antes y Después</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </section>

      {/* WHY CHOOSE US & TECHNOLOGY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-bold uppercase tracking-wider text-[#00BFFF] bg-sky-50 px-3.5 py-1 rounded-full border border-sky-200">
              Innovación Médica
            </span>

            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 leading-tight">
              ¿Por qué los Pacientes Eligen <span className="text-[#005A9C]">Cielo Dental</span>?
            </h2>

            <p className="text-slate-600 text-sm leading-relaxed">
              Combinamos la calidez humana de un equipo altamente especializado con la tecnología digital más avanzada de Latinoamérica.
            </p>

            <div className="space-y-4">
              
              <div className="flex gap-4 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm hover:border-sky-300 transition-colors">
                <div className="w-12 h-12 rounded-2xl bg-sky-100 text-[#005A9C] flex items-center justify-center shrink-0 font-bold">
                  <Activity className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-slate-800 text-base">Escáner Intraoral iTero 5D (Sin Yeso)</h4>
                  <p className="text-xs text-slate-500 mt-1">Olvídate de los moldes molestos con pasta. Obtenemos un modelo tridimensional exacto en 3 minutos.</p>
                </div>
              </div>

              <div className="flex gap-4 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm hover:border-sky-300 transition-colors">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 font-bold">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-slate-800 text-base">Anestesia Computarizada Indolora</h4>
                  <p className="text-xs text-slate-500 mt-1">Dosificación controlada gota a gota sin pinchazo molesto. Ideal para pacientes con odontofobia.</p>
                </div>
              </div>

              <div className="flex gap-4 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm hover:border-sky-300 transition-colors">
                <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0 font-bold">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-slate-800 text-base">Garantía por Escrito en Implantes</h4>
                  <p className="text-xs text-slate-500 mt-1">Entregamos certificado oficial de autenticidad y garantía internacional en todos nuestras prótesis y coronas.</p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Image Grid */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            {CLINIC_FACILITIES.slice(0, 4).map((fac, idx) => (
              <div key={idx} className="relative rounded-2xl overflow-hidden shadow-md group h-48 sm:h-56">
                <img
                  src={fac.image}
                  alt={fac.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent p-4 flex flex-col justify-end">
                  <p className="text-white font-bold text-xs line-clamp-2">{fac.title}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center space-y-3 max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#00BFFF] bg-slate-800 px-3.5 py-1 rounded-full border border-slate-700">
              Historias de Pacientes
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white">
              Lo que Dicen Quienes Confiaron su Sonrisa
            </h2>
            <p className="text-slate-400 text-sm">
              Nuestra mayor recompensa es devolver la seguridad y la felicidad a cada paciente.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-slate-800/80 rounded-3xl p-6 border border-slate-700/60 space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed italic">
                    "{t.comment}"
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-700 flex items-center gap-3">
                  <img
                    src={t.patientImage}
                    alt={t.patientName}
                    className="w-10 h-10 rounded-full object-cover border-2 border-[#00BFFF]"
                  />
                  <div>
                    <h4 className="font-bold text-xs text-white">{t.patientName}</h4>
                    <p className="text-[10px] text-[#00BFFF]">{t.treatment}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* EMERGENCY BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <EmergencyBanner onOpenAppointment={onOpenAppointment} />
      </section>

      {/* FAQS SECTION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-[#005A9C] bg-sky-50 px-3.5 py-1 rounded-full border border-sky-200">
            Dudas Frecuentes
          </span>
          <h2 className="font-heading font-extrabold text-3xl text-slate-900">
            Preguntas Frecuentes sobre la Consulta
          </h2>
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
                  onClick={() => toggleFaq(faq.id)}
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
