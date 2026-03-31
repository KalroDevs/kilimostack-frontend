import React from 'react';

const Analytics = () => {
  return (
    <div className="analytics">
      <div className="analytics-header">
        <h2><i className="fas fa-chart-line"></i> Farm Analytics</h2>
        <p>Track your farm performance and get data-driven insights</p>
      </div>

      <div className="analytics-grid">
        <div className="analytics-card">
          <h3>Production Overview</h3>
          <div className="chart-placeholder">
            <i className="fas fa-chart-bar"></i>
            <p>Production Analytics Chart</p>
            <small>Interactive charts loading...</small>
          </div>
        </div>

        <div className="analytics-card">
          <h3>Income Trends</h3>
          <div className="chart-placeholder">
            <i className="fas fa-chart-line"></i>
            <p>Income Analytics Chart</p>
            <small>Interactive charts loading...</small>
          </div>
        </div>

        <div className="analytics-card">
          <h3>Crop Performance</h3>
          <div className="chart-placeholder">
            <i className="fas fa-chart-pie"></i>
            <p>Crop Performance Analytics</p>
            <small>Interactive charts loading...</small>
          </div>
        </div>

        <div className="analytics-card">
          <h3>Resource Usage</h3>
          <div className="chart-placeholder">
            <i className="fas fa-tint"></i>
            <p>Water & Resource Usage</p>
            <small>Interactive charts loading...</small>
          </div>
        </div>
      </div>

      <div className="insights-section">
        <h3>AI-Powered Insights</h3>
        <div className="insight-item">
          <i className="fas fa-lightbulb"></i>
          <div>
            <h4>Yield Prediction</h4>
            <p>Based on current growth patterns, your maize yield is expected to increase by 15% this season.</p>
          </div>
        </div>
        <div className="insight-item">
          <i className="fas fa-chart-line"></i>
          <div>
            <h4>Optimal Harvest Time</h4>
            <p>Your beans will be ready for harvest in approximately 2 weeks. Consider preparing storage facilities.</p>
          </div>
        </div>
        <div className="insight-item">
          <i className="fas fa-seedling"></i>
          <div>
            <h4>Soil Health Recommendation</h4>
            <p>Soil analysis suggests nitrogen deficiency. Apply CAN fertilizer within the next week.</p>
          </div>
        </div>
      </div>

      <style>{`
        .analytics {
          padding: 20px 0;
        }

        .analytics-header {
          margin-bottom: 32px;
        }

        .analytics-header h2 {
          font-size: 1.8rem;
          font-weight: 800;
          color: #1a2e17;
          margin-bottom: 8px;
        }

        .analytics-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 24px;
          margin-bottom: 32px;
        }

        .analytics-card {
          background: white;
          border-radius: 24px;
          padding: 24px;
          border: 1px solid #e2efd8;
        }

        .analytics-card h3 {
          margin-bottom: 16px;
          color: #1a2e17;
        }

        .chart-placeholder {
          background: #fafef7;
          border-radius: 16px;
          padding: 40px;
          text-align: center;
          color: #7c9a6e;
        }

        .chart-placeholder i {
          font-size: 3rem;
          margin-bottom: 12px;
          display: block;
        }

        .insights-section {
          background: white;
          border-radius: 24px;
          padding: 24px;
          border: 1px solid #e2efd8;
        }

        .insights-section h3 {
          margin-bottom: 20px;
          color: #1a2e17;
        }

        .insight-item {
          display: flex;
          gap: 16px;
          padding: 16px;
          background: #fafef7;
          border-radius: 16px;
          margin-bottom: 12px;
        }

        .insight-item i {
          font-size: 1.5rem;
          color: #f5bc42;
        }

        .insight-item h4 {
          margin-bottom: 4px;
          color: #1a2e17;
        }

        .insight-item p {
          color: #5e7254;
          font-size: 0.9rem;
        }
      `}</style>
    </div>
  );
};

export default Analytics;