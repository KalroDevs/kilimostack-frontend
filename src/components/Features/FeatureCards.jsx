import React from 'react';

const FeatureCards = () => {
  const handleConsentDemo = () => {
    if (window.confirm('Demo: Allow access to your farm data for financial services?')) {
      alert('✅ Consent granted securely. Farmer consent recorded on ledger.');
    } else {
      alert('❌ Consent denied. Data remains private.');
    }
  };

  const handleSandbox = () => {
    alert('🧪 DPI Sandbox: API testing environment. Access mock endpoints for Farmer ID verification and payment simulation.');
  };

  return (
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
  );
};

export default FeatureCards;