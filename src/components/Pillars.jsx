// components/Pillars.jsx
import React from 'react';

const Pillars = () => {
  const pillars = [
    { icon: "fas fa-fingerprint", title: "Digital Farmer ID", desc: "Unique ID linked to biometrics, land records & credentials → verifiable identity across services." },
    { icon: "fas fa-university", title: "Instant Payments", desc: "Direct Benefit Transfers, digital settlements, and low-cost interoperable payment rails." },
    { icon: "fa-solid fa-circle-user", title: "Consent Manager", desc: "Farmers control who accesses data: banks, insurers, buyers. Privacy-first by design." }
  ];

  return (
    <div className="container">
      <div className="section-title">
        <h2>Modular Agri-DPI building blocks</h2>
        <p>Open, scalable, and farmer-first infrastructure</p>
      </div>
      <div className="pillars-grid">
        {pillars.map((pillar, idx) => (
          <div className="pillar-card" key={idx}>
            <div style={{ background: "#e9f3e3", width: "60px", margin: "0 auto 20px", borderRadius: "20px", padding: "12px" }}>
              <i className={pillar.icon} style={{ fontSize: "28px", color: "#2c7840" }}></i>
            </div>
            <h3>{pillar.title}</h3>
            <p>{pillar.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pillars;