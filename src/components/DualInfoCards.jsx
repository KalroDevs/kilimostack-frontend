// components/DualInfoCards.jsx
import React from 'react';

const DualInfoCards = () => {
  const handleConsentDemo = () => {
    if (confirm('Demo: Allow access to your farm data?')) {
      alert('✅ Consent granted securely.');
    } else {
      alert('❌ Consent denied.');
    }
  };

  const handleSandbox = () => {
    alert('🧪 DPI Sandbox: API testing environment.');
  };

  return (
    <div className="container">
      <div className="dual-card">
        <div className="info-card">
          <i className="fas fa-lock" style={{ fontSize: "2rem", color: "#2c7840" }}></i>
          <h3 style={{ margin: "14px 0 8px" }}>Your Data, Your Rules</h3>
          <p>Granular consent dashboard: grant or revoke access to financial institutions, agribusiness, and researchers.</p>
          <button 
            onClick={handleConsentDemo}
            style={{ marginTop: "20px", background: "#2c7840", border: "none", padding: "10px 24px", borderRadius: "40px", color: "white", cursor: "pointer" }}
          >
            Try consent flow
          </button>
        </div>
        <div className="info-card">
          <i className="fas fa-code-branch" style={{ fontSize: "2rem", color: "#2c7840" }}></i>
          <h3>Interoperability Sandbox</h3>
          <p>Connect your agri-tech via DPI APIs: Farmer Registry, Geospatial, Payment Gateway.</p>
          <button 
            onClick={handleSandbox}
            style={{ marginTop: "20px", background: "#eef5e9", border: "none", padding: "10px 24px", borderRadius: "40px", cursor: "pointer" }}
          >
            Launch sandbox
          </button>
        </div>
      </div>
    </div>
  );
};

export default DualInfoCards;