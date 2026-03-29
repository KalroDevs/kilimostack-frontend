// components/CtaSection.jsx
import React from 'react';

const CtaSection = () => {
  return (
    <div className="container">
      <div className="cta-modern">
        <i className="fas fa-hands-helping" style={{ fontSize: "2.4rem", color: "#2b6e3c" }}></i>
        <h2 style={{ margin: "12px 0" }}>Join Kenya's Agricultural Digital Revolution</h2>
        <p>Be part of KilimoSTACK — the DPI that puts farmers first.</p>
        <button 
          onClick={() => alert('Thank you! KALRO will contact you.')}
          style={{ background: "#2b6e3c", color: "white", padding: "12px 36px", border: "none", borderRadius: "50px", fontWeight: "700", marginTop: "20px", cursor: "pointer" }}
        >
          Get started →
        </button>
      </div>
    </div>
  );
};

export default CtaSection;