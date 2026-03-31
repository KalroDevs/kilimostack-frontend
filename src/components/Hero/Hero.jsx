import React from 'react';

const Hero = () => {
  const handleVerifyID = () => {
    alert('🚀 Register for Digital Farmer ID: dial *616# or visit KALRO portal.');
  };

  const handleExplore = () => {
    alert('📘 Explore DPI modules: Farmer Registry, Data Exchange, Payment Hub.');
  };

  return (
    <div className="hero"

    style={{
    position: "relative",
    backgroundImage: `
      linear-gradient(rgba(15, 60, 30, 0.43), rgba(5, 35, 18, 0.9)),
      url('/img/maize-bg.jpg')`,

  }}
    
    
    >
      <div className="hero-content">
        <div className="hero-badge">
          <i className="fas fa-crown"></i> &nbsp; Interoperable • Consent-based • Farmer-first
        </div>
        <h1>Powering Kenya's Agricultural Revolution</h1>
        <p>Interoperable registries, consent-driven data sharing, and instant payments: empowering smallholders with secure digital infrastructure. Built to transform agriculture.</p>
        <div className="hero-buttons">
          <button className="btn-primary-glow" onClick={handleVerifyID}>
            <i className="fas fa-user-plus"></i> Verify Digital Farmer ID
          </button>
          <button className="btn-outline-light" onClick={handleExplore}>
            <i className="fas fa-chart-simple"></i> Explore DPI modules
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;