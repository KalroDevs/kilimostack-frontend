// components/InsightSection.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Chart, registerables } from 'chart.js';
Chart.register(...registerables);

const InsightSection = () => {
  const [farmerCount, setFarmerCount] = useState(2.87);
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    const ctx = chartRef.current.getContext('2d');
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }
    chartInstance.current = new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [{
          label: 'Farmers (thousands)',
          data: [245, 290, 350, 430, 520, 645, 780, 940, 1150, 1380, 1650, 1920],
          borderColor: '#2c7840',
          backgroundColor: 'rgba(44,120,64,0.05)',
          tension: 0.3,
          fill: true,
          pointBackgroundColor: '#f5bc42'
        }]
      },
      options: { responsive: true }
    });
    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, []);

  const handleGrowthSimulation = () => {
    const inc = Math.floor(Math.random() * 150) + 30;
    const newFarmerCount = farmerCount + inc / 1000;
    setFarmerCount(parseFloat(newFarmerCount.toFixed(2)));
    
    if (chartInstance.current) {
      const newData = [...chartInstance.current.data.datasets[0].data];
      newData[11] = newData[11] + inc / 2.5;
      chartInstance.current.data.datasets[0].data = newData;
      chartInstance.current.update();
    }
    alert(`📈 KilimoSTACK growth: +${inc/1000}M farmers onboarded.`);
  };

  return (
    <div className="container">
      <div className="insight-row">
        <div className="kpi-card">
          <i className="fas fa-users" style={{ fontSize: "2rem", color: "#2c7840" }}></i>
          <div className="kpi-number">{farmerCount}M</div>
          <p>Farmers Enrolled</p>
          <button 
            onClick={handleGrowthSimulation}
            style={{ background: "#eef5e9", border: "none", borderRadius: "30px", padding: "6px 16px", marginTop: "10px", cursor: "pointer" }}
          >
            <i className="fas fa-chart-line"></i> Simulate growth
          </button>
        </div>
        <div className="kpi-card">
          <i className="fas fa-hand-holding-usd" style={{ fontSize: "2rem", color: "#2c7840" }}></i>
          <div className="kpi-number">KSh 15.2B</div>
          <p>Digital Transactions (YTD)</p>
        </div>
        <div className="chart-container">
          <h4 style={{ marginBottom: "12px", fontWeight: "600" }}>📈 Monthly DPI Adoption</h4>
          <canvas ref={chartRef} style={{ maxHeight: "190px", width: "100%" }}></canvas>
        </div>
      </div>
    </div>
  );
};

export default InsightSection;