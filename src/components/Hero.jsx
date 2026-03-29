// components/Hero.jsx
import React from 'react';

const Hero = ({ onOpenModal }) => {
  // Use a proper agricultural background image
//   const backgroundImageUrl = "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80";
  
  // OR use local image if you have it
  const backgroundImageUrl = "/img/maize-bg.jpg";
  
  const heroStyle = {
    background: `linear-gradient(105deg, rgba(15, 35, 10, 0.75) 0%, rgba(25, 55, 20, 0.7) 100%), url('${backgroundImageUrl}')  center/cover no-repeat`,
    
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  };

  return (
    <div className="container">
      <div className="hero" style={heroStyle}>
        <div className="hero-content">
          <div className="hero-badge">
            <i className="fas fa-crown"></i> &nbsp; Interoperable • Consent-based • Farmer-first
          </div>
          <h1>Powering Kenya's Agricultural Revolution</h1>
          <p>Interoperable registries, consent-driven data sharing, and instant payments: empowering smallholders with secure digital infrastructure. Built to transform agriculture.</p>
          <div className="hero-buttons">
            <button 
              className="btn-primary-glow" 
              onClick={() => alert('🚀 Register for Digital Farmer ID: dial *384# or visit KALRO portal.')}
            >
              <i className="fas fa-user-plus"></i> Verify Digital Farmer ID
            </button>
            <button 
              className="btn-outline-light" 
              onClick={() => alert('📘 Explore DPI modules: Farmer Registry, Data Exchange, Payment Hub.')}
            >
              <i className="fas fa-chart-simple"></i> Explore DPI modules
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;