import React from 'react';

const MegaMenu = () => {
  const sections = [
    {
      title: "🌾 Agri-DPI Core",
      items: ["Farmer ID Ecosystem", "Consent Manager", "Payment Gateway", "Land Registry Link"]
    },
    {
      title: "📊 Data & Insights",
      items: ["Geospatial Hub", "Crop Analytics", "Climate Intelligence", "Market Dashboard"]
    },
    {
      title: "🚜 For Farmers",
      items: ["Digital Extension", "Subsidy Portal", "Crop Insurance", "e-Marketplace"]
    }
  ];

  const handleClick = (item) => {
    alert(`🔍 Exploring: ${item}`);
  };

  return (
    <div className="mega-menu">
      {sections.map((section, idx) => (
        <div key={idx} className="mega-col">
          <h4>{section.title}</h4>
          {section.items.map((item, i) => (
            <a key={i} onClick={() => handleClick(item)}>{item}</a>
          ))}
        </div>
      ))}
    </div>
  );
};

export default MegaMenu;