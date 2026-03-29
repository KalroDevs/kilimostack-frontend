import React, { useState, useRef, useEffect } from 'react';
import './App.css';

// --- Component Imports ---
import TopBar from './components/TopBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Pillars from './components/Pillars';
import SmartTools from './components/SmartTools';
import InsightSection from './components/InsightSection';
import Partners from './components/Partners';
import DualInfoCards from './components/DualInfoCards';
import CtaSection from './components/CtaSection';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalView, setModalView] = useState('login'); // 'login' or 'register'

  const openModal = (view) => {
    setModalView(view);
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="app-container">
      <TopBar />
      <Navbar onOpenModal={openModal} />
      <Hero onOpenModal={openModal} />
      <Pillars />
      <SmartTools />
      <InsightSection />
      <Partners />
      <DualInfoCards />
      <CtaSection />
      <Footer />
      
      <AuthModal 
        isOpen={isModalOpen} 
        onClose={closeModal} 
        initialView={modalView}
      />
    </div>
  );
}

export default App;