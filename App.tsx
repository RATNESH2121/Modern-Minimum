import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Stats } from './components/Stats';
import { Services } from './components/Services';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { AppointmentModal } from './components/AppointmentModal';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openBooking = () => setIsModalOpen(true);
  const closeBooking = () => setIsModalOpen(false);

  return (
    <main className="min-h-screen font-sans selection:bg-cyan-200 selection:text-cyan-900">
      <Navbar onBookClick={openBooking} />

      <Hero onBookClick={openBooking} />

      <Stats />

      <Services />

      <FAQ />

      <Footer />

      <AppointmentModal
        isOpen={isModalOpen}
        onClose={closeBooking}
      />

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/919988776655"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-lg hover:shadow-green-200 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center animate-fade-in"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-message-circle">
          <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
        </svg>
      </a>
    </main>
  );
};

export default App;