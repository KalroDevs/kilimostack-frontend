import React from 'react';

const CTASection = () => {
  const handleGetStarted = () => {
    window.open("https://kilimostack.safic.org/auth/login", "_blank");
    // If you prefer same tab use:
    // window.location.href = "https://kilimostack.safic.org/auth/login";
  };

  return (
    <div className="cta-modern">
      <i className="fas fa-hands-helping" style={{ fontSize: "2.4rem", color: "#2b6e3c" }}></i>
      <h2 style={{ margin: "12px 0" }}>Join Kenya's Agricultural Digital Revolution</h2>
      <p>Be part of KilimoSTACK — the DPI that puts farmers first.</p>
      <button 
        onClick={handleGetStarted}
        style={{ 
          background: "#2b6e3c", 
          color: "white", 
          padding: "12px 36px", 
          border: "none", 
          borderRadius: "50px", 
          fontWeight: 700, 
          marginTop: "20px", 
          cursor: "pointer" 
        }}
      >
        Get started →
      </button>
    </div>
  );
};

export default CTASection;