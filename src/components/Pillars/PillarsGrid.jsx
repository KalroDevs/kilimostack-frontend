import React from 'react';

const PillarsGrid = () => {
  const pillars = [
    {
      icon: "fas fa-fingerprint",
      title: "Digital Farmer ID",
      description: "Unique ID linked to farmer records & credentials → verifiable identity across services."
    },
    {
      icon: "fa-solid fa-circle-user",
      title: "Consent Manager",
      description: "Farmers control who accesses data: banks, insurers, buyers. Privacy-first by design."
    },
    {
      icon: "fas fa-university",
      title: "Instant Payments",
      description: "Direct Benefit Transfers, digital settlements, and low-cost interoperable payment rails."
    }
  ];

  return (
    <>
      <div className="section-title">
        <h2>Modular Agri-DPI building blocks</h2>
        <p>Open, scalable, and farmer-first infrastructure</p>
      </div>
      <div className="pillars-grid">
        {pillars.map((pillar, idx) => (
          <div key={idx} className="pillar-card">
            <div style={{ background: "#e9f3e3", width: "60px", margin: "0 auto 20px", borderRadius: "20px", padding: "12px" }}>
              <i className={pillar.icon} style={{ fontSize: "28px", color: "#2c7840" }}></i>
            </div>
            <h3>{pillar.title}</h3>
            <p>{pillar.description}</p>
          </div>
        ))}
      </div>
    </>
  );
};

export default PillarsGrid;