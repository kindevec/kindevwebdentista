import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { MobileBottomBar } from './components/MobileBottomBar';
import { AppointmentModal } from './components/AppointmentModal';

import { HomePage } from './pages/HomePage';
import { SpecialtiesPage } from './pages/SpecialtiesPage';
import { AboutPage } from './pages/AboutPage';
import { ResultsPage } from './pages/ResultsPage';
import { ContactPage } from './pages/ContactPage';

// Scroll to top automatically on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return null;
}

export default function App() {
  const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);
  const [selectedSpecialty, setSelectedSpecialty] = useState('');

  const handleOpenAppointment = (specialtyName?: string) => {
    if (specialtyName) {
      setSelectedSpecialty(specialtyName);
    } else {
      setSelectedSpecialty('');
    }
    setIsAppointmentOpen(true);
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#FDFDFD] text-slate-700 font-sans selection:bg-[#00BFFF]/20 selection:text-[#005A9C] overflow-x-hidden">
        
        {/* Sticky Header */}
        <Navbar onOpenAppointment={handleOpenAppointment} />

        {/* Page Content */}
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage onOpenAppointment={handleOpenAppointment} />} />
            <Route path="/especialidades" element={<SpecialtiesPage onOpenAppointment={handleOpenAppointment} />} />
            <Route path="/nosotros" element={<AboutPage onOpenAppointment={handleOpenAppointment} />} />
            <Route path="/resultados" element={<ResultsPage onOpenAppointment={handleOpenAppointment} />} />
            <Route path="/contacto" element={<ContactPage onOpenAppointment={handleOpenAppointment} />} />
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer onOpenAppointment={handleOpenAppointment} />

        {/* Floating Action WhatsApp Chat Popover */}
        <FloatingWhatsApp />

        {/* Mobile Bottom Navigation Bar */}
        <MobileBottomBar onOpenAppointment={() => handleOpenAppointment()} />

        {/* Global Appointment Booking Modal */}
        <AppointmentModal
          isOpen={isAppointmentOpen}
          onClose={() => setIsAppointmentOpen(false)}
          preselectedSpecialty={selectedSpecialty}
        />

      </div>
    </Router>
  );
}
