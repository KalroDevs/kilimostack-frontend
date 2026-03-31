import React from 'react';

const KPICards = ({ farmerCount, onGrowthSimulate }) => {
  const formatFarmerCount = (count) => {
    return (count / 1000).toFixed(2) + 'M';
  };

  const handleGrowthSimulation = () => {
    const inc = onGrowthSimulate();
    alert(`📈 KilimoSTACK growth simulation: +${(inc / 1000).toFixed(2)}M farmers onboarded.`);
  };

  return (
    <div className="insight-row">
      <div className="kpi-card">
        <i className="fas fa-users" style={{ fontSize: "2rem", color: "#2c7840" }}></i>
        {/* <div className="kpi-number">{formatFarmerCount(farmerCount)}</div> */}
        <div className="kpi-number">7.075 Million</div>
        <p>Farmers Registered</p>
        <button 
          onClick={handleGrowthSimulation}
          style={{ background: "#eef5e9", border: "none", borderRadius: "30px", padding: "6px 16px", marginTop: "10px", cursor: "pointer" }}
        >
          <i className="fas fa-chart-line"></i> Simulate growth
        </button>
      </div>
      <div className="kpi-card">
        <i className="fas fa-hand-holding-usd" style={{ fontSize: "2rem", color: "#2c7840" }}></i>
        <div className="kpi-number">USD 1.2 Billion</div>
        <p>Value of Kenya Digital Agriculture Market(Source: kenresearch.com)</p>
      </div>
    </div>
  );
};

export default KPICards;