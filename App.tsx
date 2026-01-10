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
    </main>
  );
};

export default App;