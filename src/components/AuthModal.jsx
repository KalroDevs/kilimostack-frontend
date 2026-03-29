// components/AuthModal.jsx
import React, { useState, useEffect } from 'react';

const AuthModal = ({ isOpen, onClose, initialView }) => {
  const [view, setView] = useState(initialView);

  useEffect(() => {
    if (isOpen) {
      setView(initialView);
    }
  }, [isOpen, initialView]);

  if (!isOpen) return null;

  const handleLogin = () => {
    const email = document.getElementById('loginEmail')?.value;
    if (email) {
      alert(`✅ Welcome back ${email}! You've accessed the KilimoSTACK Partner Dashboard. DPI APIs, farmer consent gateway, and analytics now available.`);
      onClose();
    } else {
      alert('Please enter your registered email to access partner services.');
    }
  };

  const handleRegister = () => {
    const org = document.getElementById('orgName')?.value;
    const type = document.getElementById('partnerType')?.value;
    if (org) {
      alert(`🎉 Registration request submitted for ${org} (${type}). KALRO will verify your partnership within 2-3 business days. Welcome to KilimoSTACK ecosystem!`);
      onClose();
    } else {
      alert('Please fill in your organization details.');
    }
  };

  return (
    <div className={`modal ${isOpen ? 'open' : ''}`} onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <span className="modal-close" onClick={onClose}>&times;</span>
        
        {view === 'login' ? (
          <div id="loginForm">
            <h2><i className="fas fa-handshake"></i> Service Provider Login</h2>
            <p style={{ color: "#5e7254", marginBottom: "20px" }}>Access KilimoSTACK ecosystem for Agri-Techs, Banks, SACCOs, FPOs, Processors & more</p>
            <div className="form-group">
              <label>Business/Organization Email</label>
              <input type="email" id="loginEmail" placeholder="partner@agritech.co.ke" />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input type="password" id="loginPassword" placeholder="••••••••" />
            </div>
            <button className="submit-btn" onClick={handleLogin}>
              <i className="fas fa-sign-in-alt"></i> Login to Service Provider Portal
            </button>
            <div className="toggle-auth">
              Don't have an account? <a onClick={() => setView('register')}>Register as a Service Provider →</a>
            </div>
          </div>
        ) : (
          <div id="registerForm">
            <h2><i className="fas fa-user-plus"></i> Partner Registration</h2>
            <p style={{ color: "#5e7254" }}>Join KilimoSTACK ecosystem as:</p>
            <div className="partner-types">
              <span className="partner-badge">Agri-Tech</span>
              <span className="partner-badge">Bank/Financial</span>
              <span className="partner-badge">SACCO</span>
              <span className="partner-badge">FPO</span>
              <span className="partner-badge">Input Provider</span>
              <span className="partner-badge">Aggregator</span>
              <span className="partner-badge">Marketer</span>
              <span className="partner-badge">Processor</span>
            </div>
            <div className="form-group">
              <label>Organization Type</label>
              <select id="partnerType">
                <option>Agri-Tech / Digital Solutions</option>
                <option>Bank / Financial Institution</option>
                <option>SACCO / Credit Union</option>
                <option>Farmer Producer Organization (FPO)</option>
                <option>Input Provider (Seeds/Fertilizer)</option>
                <option>Aggregator / Trader</option>
                <option>Marketer / Exporter</option>
                <option>Processor / Manufacturer</option>
              </select>
            </div>
            <div className="form-group">
              <label>Organization Name</label>
              <input type="text" id="orgName" placeholder="e.g., Kilimo Finance Ltd" />
            </div>
            <div className="form-group">
              <label>Business Email</label>
              <input type="email" id="regEmail" placeholder="contact@organization.com" />
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input type="tel" id="regPhone" placeholder="+254 XXX XXX" />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input type="password" id="regPassword" placeholder="Create strong password" />
            </div>
            <button className="submit-btn" onClick={handleRegister}>
              <i className="fas fa-check-circle"></i> Register & Verify
            </button>
            <div className="toggle-auth">
              Already registered? <a onClick={() => setView('login')}>Login to your account →</a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthModal;