// components/Navbar.jsx
import React from 'react';

const Navbar = ({ onOpenModal }) => {
  return (
    <div className="container">
      <div className="navbar">
        <div className="logo-area">
           <div className="logo-icon">
            <img src="/img/gok-logo-flag.png" alt="GOK Logo" />
          </div>           

          <div className="logo-text">
            <h1>KilimoSTACK</h1>
            <span>Agricultural Digital Public Infrastructure</span>
          </div>
        </div>
        <div className="nav-links">
          <div className="nav-item">
            <button className="nav-link">
              <i className="fas fa-home"></i> Home <i className="fas fa-chevron-down"></i>
            </button>
            <div className="mega-menu">
              <div className="mega-col">
                <h4>🌾 Agri-DPI Core</h4>
                <a href="#">Farmer ID Ecosystem</a>
                <a href="#">Consent Manager</a>
                <a href="#">Payment Gateway</a>
                <a href="#">Land Registry Link</a>
              </div>
              <div className="mega-col">
                <h4>📊 Data & Insights</h4>
                <a href="#">Geospatial Hub</a>
                <a href="#">Crop Analytics</a>
                <a href="#">Climate Intelligence</a>
                <a href="#">Market Dashboard</a>
              </div>
              <div className="mega-col">
                <h4>🚜 For Farmers</h4>
                <a href="#">Digital Extension</a>
                <a href="#">Subsidy Portal</a>
                <a href="#">Crop Insurance</a>
                <a href="#">e-Marketplace</a>
              </div>
            </div>
          </div>
          <div className="nav-item">
            <button className="nav-link">
              <i className="fas fa-id-card"></i> Farmer Registry <i className="fas fa-chevron-down"></i>
            </button>
            <div className="dropdown-menu">
              <a href="#">Register Farmer ID</a>
              <a href="#">Update Land Records</a>
              <a href="#">Verify Identity</a>
            </div>
          </div>
          <div className="nav-item">
            <button className="nav-link">
              <i className="fas fa-exchange-alt"></i> DPI Services <i className="fas fa-chevron-down"></i>
            </button>
            <div className="dropdown-menu">
              <a href="#">Data Exchange</a>
              <a href="#">Payment Rails</a>
              <a href="#">Developer APIs</a>
            </div>
          </div>
          <div className="partner-auth-buttons">
            <button className="btn-login" onClick={() => onOpenModal('login')}>
              <i className="fas fa-sign-in-alt"></i> Service Provider Login
            </button>
            <button className="btn-register" onClick={() => onOpenModal('register')}>
              <i className="fas fa-user-plus"></i> Register
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;