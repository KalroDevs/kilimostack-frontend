// components/Partners.jsx
import React from 'react';

const Partners = () => {
  const partners = [
    { name: "MoALD", img: "/img/gok.png" },
    { name: "KALRO", img: "/img/kalro.png" },
    { name: "SAFIC", img: "/img/safic.png" }
  ];

  return (
    <div className="container">
      <div className="partners-section">
        <div style={{ textAlign: "center" }}>
          <i className="fas fa-handshake" style={{ fontSize: "2rem", color: "#2c7840" }}></i>
          <h2 style={{ marginTop: "8px", fontWeight: "700" }}>Trusted by ecosystem partners</h2>
          <p>Collaborating to build Kenya's digital agriculture infrastructure</p>
        </div>
        <div className="partners-grid">
          {partners.map((partner, idx) => (
            <div className="partner-logo" key={idx}>
              <img src={partner.img} alt={partner.name} />
              <span>{partner.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Partners;