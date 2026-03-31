import React, { useEffect } from 'react';
import { useLineChart } from '../../hooks/useChart';

const AdoptionChart = ({ farmerCount }) => {
  const labels = ['Oct', 'Nov', 'Dec'];
  const baseData = [2437714, 187527, 65887];


  const { chartRef, updateData, isReady } = useLineChart(
    labels,
    [{
      label: 'Farmers',
      data: baseData,
      borderColor: '#2c7840',
      backgroundColor: 'rgba(44,120,64,0.05)',
      tension: 0.3,
      fill: true,
      pointBackgroundColor: '#f5bc42'
    }],
    {
      responsive: true,
      maintainAspectRatio: true,
      legendPosition: 'top'
    }
  );

  // Update chart when farmerCount changes
  useEffect(() => {
    if (isReady && farmerCount > 1920) {
      const updatedData = [...baseData];
      updatedData[11] = farmerCount;
      
      updateData({
        datasets: [{
          data: updatedData
        }]
      });
    }
  }, [farmerCount, isReady, updateData]);

  // Export chart as image
  const handleExport = () => {
    if (chartRef.current) {
      // You can implement export functionality here
      const link = document.createElement('a');
      link.download = 'adoption-chart.png';
      link.href = chartRef.current.toDataURL();
      link.click();
    }
  };

  return (
    <div className="chart-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <h4 style={{ fontWeight: 600 }}>📈 Monthly Registration</h4>
        <button 
          onClick={handleExport}
          style={{ background: '#f0f7eb', border: 'none', padding: '4px 12px', borderRadius: '20px', cursor: 'pointer' }}
        >
          <i className="fas fa-download"></i> Export
        </button>
      </div>
      <canvas ref={chartRef} style={{ maxHeight: "190px", width: "100%" }}></canvas>
    </div>
  );
};

export default AdoptionChart;