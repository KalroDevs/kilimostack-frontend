import React from 'react';

const PartnersSection = () => {
  const partners = [
    { name: " ", image: "/img/gok.png", alt: "Ministry of Agriculture and Livestock Development" },
    { name: " ", image: "/img/kalro.png", alt: "Kenya Agricultural and Livestock Research Organization" },
    { name: " ", image: "/img/safic.png", alt: "Safe Food Institute of Canada" }
  ];

  return (
    <div className="partners-section">
      <div style={{ textAlign: "center" }}>
       <i className="fa-regular fa-handshake"></i>
        <h2 style={{ marginTop: "8px", fontWeight: 700 }}>Trusted by ecosystem partners</h2>
        <p>Collaborating to build Kenya's digital agriculture infrastructure</p>
      </div>
      <div className="partners-grid">
        {partners.map((partner, idx) => (
          <div key={idx} className="partner-logo">
            <div className="placeholder-logo">
              <img 
                src={partner.image} 
                alt={partner.alt}
                style={{ width: "80px", height: "80px", objectFit: "contain" }}
              />
              <span style={{ marginTop: "8px", display: "block" }}>{partner.name}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PartnersSection;
