export interface Specialty {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  heroImage: string;
  procedures: string[];
  duration: string;
  recovery: string;
  benefits: string[];
  recommendedFor: string;
}

export interface Doctor {
  id: string;
  name: string;
  title: string;
  specialty: string;
  bio: string;
  experienceYears: number;
  image: string;
  credentials: string[];
  languages: string[];
}

export interface BeforeAfterCase {
  id: string;
  title: string;
  category: 'ortodoncia' | 'implantes' | 'blanqueamiento' | 'estetica' | 'endodoncia';
  beforeImage: string;
  afterImage: string;
  duration: string;
  patientAge: number;
  description: string;
  doctorName: string;
}

export interface Testimonial {
  id: string;
  patientName: string;
  patientImage: string;
  treatment: string;
  rating: number;
  comment: string;
  date: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'ortodoncia' | 'emergencias' | 'pagos';
}

export interface AppointmentData {
  fullName: string;
  phone: string;
  specialty: string;
  doctor: string;
  preferredDate: string;
  preferredTime: string;
  notes: string;
  isEmergency: boolean;
}
