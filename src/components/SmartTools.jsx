// components/SmartTools.jsx
import React from 'react';

const SmartTools = () => {
  const tools = [
    { icon: "fas fa-cloud-sun-rain", title: "Weather & Pest Alerts", desc: "Hyperlocal forecasts & early warnings", btnText: "Activate" },
    { icon: "fas fa-chart-line", title: "Price Discovery", desc: "Real-time market prices across 45 counties", btnText: "Check rates" },
    { icon: "fas fa-file-invoice-dollar", title: "Credit Eligibility", desc: "Farmer ID + land data → pre-qualify", btnText: "Simulate loan" },
    { icon: "fas fa-seedling", title: "Crop Health AI", desc: "NDVI analysis & pest detection", btnText: "Try scanner" },
    { icon: "fas fa-tractor", title: "Subsidy Tracker", desc: "Track fertilizer & seed subsidies", btnText: "Track now" },
    { icon: "fas fa-hand-holding-water", title: "Irrigation Advisor", desc: "Smart water scheduling", btnText: "Get advice" }
  ];

  const handleToolClick = () => {
    alert('🔧 KilimoSTACK Action Tool powered by DPI data layers.');
  };

  return (
    <div className="container">
      <div className="section-title">
        <h2>⚙️ Smart Action Tools</h2>
        <p>Real-time utilities powered by KilimoSTACK DPI — scroll to explore</p>
      </div>
      <div className="tools-horizontal-section">
        <div className="tools-horizontal-scroll">
          {tools.map((tool, idx) => (
            <div className="tool-item-horizontal" key={idx}>
              <i className={tool.icon} style={{ fontSize: "2rem", color: "#2c7840", marginBottom: "16px", display: "block" }}></i>
              <h4>{tool.title}</h4>
              <p>{tool.desc}</p>
              <button className="tool-btn" onClick={handleToolClick}>{tool.btnText}</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SmartTools;