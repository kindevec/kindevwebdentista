import { Specialty, Doctor, BeforeAfterCase, Testimonial, FAQItem } from '../types';

export const CLINIC_INFO = {
  name: 'Cielo Dental',
  tagline: 'Odontología de Alta Tecnología y Estética Dental Avanzada',
  phone: '+593 99 195 2889',
  phoneDisplay: '+593 99 195 2889',
  emergencyPhone: '+593 99 195 2889',
  whatsappUrl: 'https://wa.me/593991952889?text=Hola,%20deseo%20agendar%20una%20cita%20dental%20en%20Cielo%20Dental',
  facebookUrl: 'https://www.facebook.com/kindevec/',
  instagramUrl: 'https://www.instagram.com/kindevx/',
  address: 'Av. Las Palmas 405 y Calle Los Laureles, Edificio Cielo Tower, Piso 3',
  city: 'Quito, Ecuador',
  email: 'contacto@cielodental.com',
  schedule: {
    weekdays: 'Lunes a Viernes: 08:00 AM - 08:00 PM',
    saturdays: 'Sábados: 09:00 AM - 05:00 PM',
    emergencies: 'Urgencias Dentales: Atención 24 Horas los 365 días del año',
  },
  stats: {
    patientsServed: 15400,
    yearsExperience: 14,
    satisfactionRate: 99.4,
    specialistsCount: 9,
  }
};

export const SPECIALTIES: Specialty[] = [
  {
    id: 'ortodoncia',
    title: 'Ortodoncia Invisible & Digital',
    shortDesc: 'Alineación perfecta de dientes mediante alienadores invisibles de última generación o brackets estéticos de zafiro.',
    fullDesc: 'Utilizamos tecnología de escaneo 3D iTero para planificar tu tratamiento de ortodoncia de manera digital. Visualiza los resultados de tu sonrisa antes de empezar con nuestros alineadores invisibles o brackets estéticos de autoligado.',
    iconName: 'Sparkles',
    heroImage: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=1200&auto=format&fit=crop',
    procedures: ['Alineadores Invisibles CieloClear', 'Brackets de Zafiro Estéticos', 'Ortodoncia de Autoligado Damon', 'Ortodoncia Lingual Invisible'],
    duration: '6 a 18 meses (según complejidad)',
    recovery: 'Cero tiempo de inactividad',
    benefits: ['Diseño 3D previo', 'Prácticamente imperceptibles', 'Higiene fácil y removibles', 'Menos visitas al consultorio'],
    recommendedFor: 'Pacientes que buscan corregir apiñamiento o mordida de forma discreta y cómoda.'
  },
  {
    id: 'implantes',
    title: 'Implantes Dentales & Cirugía Guiada',
    shortDesc: 'Recupera tu sonrisa y capacidad masticatoria con implantes de titanio y zirconio de integración biológica inmediata.',
    fullDesc: 'Recupera piezas dentales perdidas de forma permanente con implantes de integración ósea asistidos por tomografía 3D CBCT y cirugía sin bisturí guiada por computadora.',
    iconName: 'ShieldCheck',
    heroImage: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1200&auto=format&fit=crop',
    procedures: ['Implante Unitario de Alta Gama', 'Implantes en 24h (Carga Inmediata)', 'Rehabilitación All-on-4 / All-on-6', 'Regeneración Ósea Guiada por Láser'],
    duration: '1 a 3 sesiones principales',
    recovery: '24 a 48 horas con cuidados mínimos',
    benefits: ['Aspecto y fuerza 100% natural', 'Previene la pérdida de hueso maxilar', 'Garantía extendida por escrito', 'Procedimiento indoloro bajo sedación'],
    recommendedFor: 'Pacientes con pérdida de una, varias o todas las piezas dentales que buscan una solución definitiva.'
  },
  {
    id: 'blanqueamiento',
    title: 'Blanqueamiento & Estética Smile Design',
    shortDesc: 'Aclara hasta 8 tonos tu sonrisa en una sola sesión de 45 minutos con tecnología de luz fría LED y plasma.',
    fullDesc: 'Logra una sonrisa radiante y libre de manchas sin dañar el esmalte gracias a nuestro protocolo exclusivo con peróxido fotoactivado y desensibilizantes de nanofosfato.',
    iconName: 'Sun',
    heroImage: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?q=80&w=1200&auto=format&fit=crop',
    procedures: ['Blanqueamiento Láser LED de 1 Sesión', 'Kits de Blanqueamiento Personalizado para Casa', 'Carillas de Porcelana Ultra-Finas (Sin Desgaste)', 'Diseño Digital de Sonrisa (DSD)'],
    duration: '45 a 60 minutos',
    recovery: 'Inmediata (evitar alimentos pigmentados 48h)',
    benefits: ['Resultados visibles inmediatos', 'Cero sensibilidad dental con protocolo reactivo', 'Esmalte protegido y pulido brillante', 'Sonrisa fotogénica y rejuvenecida'],
    recommendedFor: 'Personas con dientes manchados por café, té, tabaco o que desean lucir una sonrisa de impacto en eventos.'
  },
  {
    id: 'endodoncia',
    title: 'Endodoncia Microscópica (Tratamiento de Conducto)',
    shortDesc: 'Salva tu diente natural sin dolor en 1 sola cita gracias a la micro-endodoncia con microscopio óptico Zeiss.',
    fullDesc: 'Eliminamos la infección del nervio dental de forma precisa e indolora utilizando magnificación microscópica Zeiss y limas de níquel-titanio termotratadas.',
    iconName: 'Zap',
    heroImage: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1200&auto=format&fit=crop',
    procedures: ['Endodoncia Unirradicular / Multirradicular', 'Re-tratamiento Endodóntico Complejo', 'Sellado Biocerámico Indoloro', 'Cirugía Apical Microscópica'],
    duration: '1 sola sesión de 60 minutos',
    recovery: 'Inmediata, alivio instantáneo del dolor',
    benefits: ['Salva la pieza dental original', 'Elimina el dolor intenso de raíz', 'Precisión microscópica del 99.8%', 'Anestesia computarizada indolora'],
    recommendedFor: 'Pacientes con dolor dental agudo, sensibilidad severa o caries profundas que afectan el nervio.'
  },
  {
    id: 'odontopediatria',
    title: 'Odontopediatría & Ortodoncia Infantil',
    shortDesc: 'Cuidado dental especializado para bebés y niños en un ambiente lúdico, cálido y libre de ansiedad o temor.',
    fullDesc: 'Diseñado para crear experiencias positivas desde la primera infancia. Nuestros especialistas en odontopediatría atienden a niños con paciencia, tecnología no invasiva y técnicas de relajación.',
    iconName: 'HeartHandshake',
    heroImage: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=1200&auto=format&fit=crop',
    procedures: ['Sellantes y Fluoración Preventiva', 'Ortopedia Funcional de los Maxilares', 'Tratamiento de Caries con gel enzimático', 'Atención para traumatismos dentales infantiles'],
    duration: 'Sesiones cortas de 30 minutos',
    recovery: 'Sin molestias post-atención',
    benefits: ['Ambiente sin miedo ni estrés', 'Prevención temprana de maloclusiones', 'Hábitos de higiene divertidos', 'Atención por especialistas amables'],
    recommendedFor: 'Bebés, niños y adolescentes desde la erupción de su primer diente de leche.'
  },
  {
    id: 'emergencias',
    title: 'Urgencias Dentales 24/7',
    shortDesc: 'Atención inmediata ante dolores severos, fracturas dentales, inflamación o traumatismos en cualquier momento del día.',
    fullDesc: 'Contamos con un equipo de guardia permanente para resolver dolor agudo, dientes rotos, sangrado profuso o prótesis fracturadas de forma rápida y compasiva.',
    iconName: 'AlertCircle',
    heroImage: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1200&auto=format&fit=crop',
    procedures: ['Alivio Inmediato del Dolor Severo', 'Reimplantación de Diente Avulsionado por Golpe', 'Tratamiento de Flemón e Infección Aguda', 'Reparación de Urgencia en Prótesis o Brackets'],
    duration: 'Atención prioritaria inmediata',
    recovery: 'Alivio en la primera hora de atención',
    benefits: ['Disponible las 24 horas, 365 días', 'Sin largas esperas en sala', 'Anestesia de acción rápida', 'Farmacia y radiología digital en sitio'],
    recommendedFor: 'Cualquier persona que sufra un dolor insoportable, accidente o emergencia estomatalógica.'
  }
];

export const DOCTORS: Doctor[] = [
  {
    id: 'dr-carlos-mendoza',
    name: 'Dr. Carlos Mendoza Cielo',
    title: 'Director Médico y Especialista en Implante y Rehabilitación Oral',
    specialty: 'Implantes & Cirugía Maxilofacial',
    bio: 'Pionero en cirugía implantológica guiada por computadora con más de 14 años de experiencia en casos de alta complejidad. Miembro activo de la International Team for Implantology (ITI).',
    experienceYears: 14,
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=800&auto=format&fit=crop',
    credentials: ['Doctor en Odontología - USFQ', 'Especialista en Implantología - Universidad de Buenos Aires', 'Master en Cirugía Guiada 3D - Hamburgo, Alemania'],
    languages: ['Español', 'Inglés', 'Alemán']
  },
  {
    id: 'dra-valeria-rodriguez',
    name: 'Dra. Valeria Rodríguez V.',
    title: 'Especialista en Ortodoncia Invisible y Diseño Digital de Sonrisa',
    specialty: 'Ortodoncia & Invisalign Diamond Provider',
    bio: 'Apasionada por transformar sonrisas con sistemas invisibles. Ha transformado la sonrisa de más de 2,500 pacientes utilizando la plataforma 3D DSD y alineadores de alta precisión.',
    experienceYears: 11,
    image: 'https://images.unsplash.com/photo-1594824813566-8143890f5b13?q=80&w=800&auto=format&fit=crop',
    credentials: ['Especialidad en Ortodoncia - UNAM', 'Certificación Invisalign Master Diamond', 'Docente de Posgrado en Biomecánica Dental'],
    languages: ['Español', 'Inglés']
  },
  {
    id: 'dr-mateo-benitez',
    name: 'Dr. Mateo Benítez P.',
    title: 'Especialista en Endodoncia Microscópica y Microcirugía Apical',
    specialty: 'Endodoncia Microscópica',
    bio: 'Dedicado a la conservación de las piezas dentales mediante micro-endodoncia de máxima precisión. Utiliza microscopio óptico de alta magnificación en el 100% de sus procedimientos.',
    experienceYears: 9,
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=800&auto=format&fit=crop',
    credentials: ['Especialista en Endodoncia - Universidad de Barcelona', 'Diplomado en Microcirugía Apical Endodóntica', 'Socio de la Sociedad de Endodoncia'],
    languages: ['Español', 'Portugués']
  },
  {
    id: 'dra-sofia-espinoza',
    name: 'Dra. Sofía Espinoza K.',
    title: 'Especialista en Odontopediatría y Ortodoncia Interceptiva',
    specialty: 'Odontopediatría & Atención Infantil',
    bio: 'Especializada en crear lazos de confianza con niños y adolescentes. Creadora del programa "Cielo Kids Sin Miedo" para que la visita al dentista sea divertida y reconfortante.',
    experienceYears: 8,
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=800&auto=format&fit=crop',
    credentials: ['Odontopediatra Certificada - Universidad Chile', 'Máster en Ortodoncia Interceptiva Infantil', 'Certificación en Sedación Consciente Nitroso'],
    languages: ['Español', 'Inglés']
  }
];

export const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    id: 'caso-1',
    title: 'Diseño de Sonrisa & Carillas Estéticas',
    category: 'estetica',
    beforeImage: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=800&auto=format&fit=crop',
    afterImage: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop',
    duration: '2 Sesiones (10 días)',
    patientAge: 29,
    description: 'Corrección de desgaste anterior, desalineación leve y manchas profundas mediante 8 carillas de porcelana ultradelgadas E-Max.',
    doctorName: 'Dr. Carlos Mendoza'
  },
  {
    id: 'caso-2',
    title: 'Ortodoncia Invisible CieloClear',
    category: 'ortodoncia',
    beforeImage: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800&auto=format&fit=crop',
    afterImage: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?q=80&w=800&auto=format&fit=crop',
    duration: '11 Meses',
    patientAge: 34,
    description: 'Cierre de diastema severo y alineación de arco superior e inferior sin necesidad de brackets tradicionales metálicos.',
    doctorName: 'Dra. Valeria Rodríguez'
  },
  {
    id: 'caso-3',
    title: 'Rehabilitación sobre Implante y Corona Zirconio',
    category: 'implantes',
    beforeImage: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800&auto=format&fit=crop',
    afterImage: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop',
    duration: '3 Meses (Carga Inmediata)',
    patientAge: 46,
    description: 'Sustitución de incisivo central fracturado mediante implante de titanio de alta pureza y corona de zirconio translúcido.',
    doctorName: 'Dr. Carlos Mendoza'
  },
  {
    id: 'caso-4',
    title: 'Blanqueamiento Láser LED de Alta Potencia',
    category: 'blanqueamiento',
    beforeImage: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=800&auto=format&fit=crop',
    afterImage: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?q=80&w=800&auto=format&fit=crop',
    duration: '1 Sesión (45 minutos)',
    patientAge: 27,
    description: 'Aclaramiento de 7 tonos en escala Vita con protocolo de fotoactivación LED sin generar hipersensibilidad.',
    doctorName: 'Dra. Valeria Rodríguez'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    patientName: 'Camila Torres S.',
    patientImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
    treatment: 'Ortodoncia Invisible',
    rating: 5,
    comment: '¡Mi experiencia en Cielo Dental fue insuperable! Usé los alineadores invisibles y en menos de 1 año mi sonrisa cambió por completo. La atención del personal es super cálida y las instalaciones parecen un spa de tecnología.',
    date: 'Julio 2026'
  },
  {
    id: 'test-2',
    patientName: 'Ing. Fernando Larrea',
    patientImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
    treatment: 'Implantes Dentales & Corona Zirconio',
    rating: 5,
    comment: 'Tenía mucho miedo a los implantes por experiencias pasadas en otros sitios. El Dr. Mendoza me explicó todo con una tomografía 3D en la pantalla y el procedimiento fue 100% sin dolor. Volví a comer tranquilo.',
    date: 'Junio 2026'
  },
  {
    id: 'test-3',
    patientName: 'María José Benalcázar',
    patientImage: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&auto=format&fit=crop',
    treatment: 'Urgencia Dental 24H & Endodoncia',
    rating: 5,
    comment: 'Tuve un dolor insoportable un domingo a las 11 PM. Me atendieron de urgencia en Cielo Dental en 20 minutos. El Dr. Benítez fue super profesional y me alivió el dolor al instante. ¡Eternamente agradecida!',
    date: 'Mayo 2026'
  },
  {
    id: 'test-4',
    patientName: 'Santi y Mónica Paz',
    patientImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop',
    treatment: 'Odontopediatría Cielo Kids',
    rating: 5,
    comment: 'Llevar a mi hijo de 6 años al dentista antes era un drama de llanto. La Dra. Sofía tiene una magia especial con los niños, le mostraron caricaturas con lentes de realidad virtual y salió feliz contándome de sus dientes limpios.',
    date: 'Julio 2026'
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'general',
    question: '¿Cómo puedo agendar una cita o valoración inicial?',
    answer: 'Puedes agendar directamente haciendo clic en el botón "Agendar Cita por WhatsApp" en nuestra web, llamando al +593 99 195 2889 o completando el formulario de contacto. Te responderemos en menos de 5 minutos.'
  },
  {
    id: 'faq-2',
    category: 'emergencias',
    question: '¿Tienen atención de emergencias durante la madrugada o fines de semana?',
    answer: 'Sí. Contamos con un equipo de odontólogos de guardia las 24 horas, los 365 días del año. Si tienes dolor agudo, trauma o fractura dental, comunícate de inmediato a nuestra línea de emergencia.'
  },
  {
    id: 'faq-3',
    category: 'ortodoncia',
    question: '¿Cuál es la diferencia entre los brackets de zafiro y los alineadores invisibles?',
    answer: 'Los alineadores invisibles son placas transparentes removibles que te permiten comer libremente y cepillarte con facilidad. Los brackets de zafiro son fijos pero altamente estéticos al ser translúcidos. Ambas opciones logran resultados espectaculares.'
  },
  {
    id: 'faq-4',
    category: 'general',
    question: '¿Los procedimientos en Cielo Dental causan dolor?',
    answer: 'No. En Cielo Dental utilizamos anestesia computarizada de alta precisión y protocolos de odontología sin dolor. Para casos complejos o pacientes con alta ansiedad, ofrecemos sedación consciente supervisada.'
  },
  {
    id: 'faq-5',
    category: 'pagos',
    question: '¿Qué formas de pago aceptan y ofrecen diferidos?',
    answer: 'Aceptamos todas las tarjetas de crédito y débito con diferidos de 3, 6, 12 y hasta 24 meses sin intereses con bancos afiliados. También aceptamos transferencias y planes de pago por etapas.'
  },
  {
    id: 'faq-6',
    category: 'ortodoncia',
    question: '¿A qué edad se recomienda llevar a los niños por primera vez al ortodoncista?',
    answer: 'La Asociación de Ortodoncia recomienda la primera evaluación preventiva a los 6 o 7 años para detectar problemas en el desarrollo de los huesos maxilares antes de que se consoliden.'
  }
];

export const CLINIC_FACILITIES = [
  {
    title: 'Consultorios con Vista Ergonómica y Pantalla 4K',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=800&auto=format&fit=crop',
    desc: 'Sillones de cuero ergonómico con masajista incorporado para máxima relajación durante la consulta.'
  },
  {
    title: 'Centro de Radiología Digital CBCT 3D',
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=800&auto=format&fit=crop',
    desc: 'Tomógrafo de ultra baja radiación para diagnósticos óseos inmediatos en menos de 20 segundos.'
  },
  {
    title: 'Escáner Intraoral iTero Element 5D',
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop',
    desc: 'Cero impresiones molestas de yeso. Captura 6,000 imágenes por segundo para moldes 3D perfectos.'
  },
  {
    title: 'Área Steril-Zone con Autoclave Clase B',
    image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=800&auto=format&fit=crop',
    desc: 'Protocolos de esterilización hospitalaria con trazabilidad biológica en cada instrumental.'
  }
];
