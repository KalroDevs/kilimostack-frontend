import React from 'react';

const ScoreCard = () => {
  const score = 78;
  const maxScore = 100;
  const rating = score >= 80 ? 'Excellent' : score >= 60 ? 'Good' : 'Fair';

  const metrics = [
    { label: 'Payment History', value: 85, icon: 'fas fa-calendar-check' },
    { label: 'Farm Productivity', value: 72, icon: 'fas fa-chart-line' },
    { label: 'Sustainability', value: 88, icon: 'fas fa-leaf' },
    { label: 'Community Engagement', value: 65, icon: 'fas fa-users' }
  ];

  return (
    <div className="score-card">
      <div className="section-header">
        <i className="fas fa-star"></i>
        <h3>Credit & Trust Score</h3>
      </div>
      <div className="score-circle">
        <svg viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="none" stroke="#eef5e9" strokeWidth="8"/>
          <circle 
            cx="50" cy="50" r="45" fill="none" 
            stroke="#2b6e3c" strokeWidth="8"
            strokeDasharray={`${(score / maxScore) * 283} 283`}
            strokeLinecap="round"
            transform="rotate(-90 50 50)"
          />
        </svg>
        <div className="score-text">
          <span className="score-value">{score}</span>
          <span className="score-max">/{maxScore}</span>
          <span className="score-rating">{rating}</span>
        </div>
      </div>
      <div className="metrics-grid">
        {metrics.map((metric, idx) => (
          <div key={idx} className="metric-item">
            <i className={metric.icon}></i>
            <div className="metric-info">
              <span className="metric-label">{metric.label}</span>
              <div className="metric-bar">
                <div className="metric-fill" style={{ width: `${metric.value}%` }}></div>
              </div>
              <span className="metric-value">{metric.value}%</span>
            </div>
          </div>
        ))}
      </div>
      <button className="improve-btn">How to Improve →</button>

      <style>{`
        .score-card {
          background: white;
          border-radius: 28px;
          padding: 24px;
          border: 1px solid #e2efd8;
        }

        .score-circle {
          position: relative;
          width: 150px;
          height: 150px;
          margin: 20px auto;
        }

        .score-circle svg {
          width: 100%;
          height: 100%;
          transform: rotate(-90deg);
        }

        .score-text {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          text-align: center;
        }

        .score-value {
          display: block;
          font-size: 2rem;
          font-weight: 800;
          color: #2b6e3c;
        }

        .score-max {
          font-size: 0.8rem;
          color: #7c9a6e;
        }

        .score-rating {
          display: block;
          font-size: 0.75rem;
          color: #5e7254;
        }

        .metrics-grid {
          margin-top: 20px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .metric-item {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .metric-item i {
          font-size: 1.2rem;
          color: #2b6e3c;
          width: 30px;
        }

        .metric-info {
          flex: 1;
        }

        .metric-label {
          display: block;
          font-size: 0.8rem;
          font-weight: 500;
          margin-bottom: 4px;
          color: #5e7254;
        }

        .metric-bar {
          background: #eef5e9;
          height: 6px;
          border-radius: 3px;
          overflow: hidden;
          margin-bottom: 4px;
        }

        .metric-fill {
          background: linear-gradient(90deg, #2b6e3c, #4cae4c);
          height: 100%;
          border-radius: 3px;
          transition: width 0.3s ease;
        }

        .metric-value {
          font-size: 0.7rem;
          color: #2b6e3c;
          font-weight: 600;
        }

        .improve-btn {
          width: 100%;
          background: #f0f7eb;
          border: none;
          padding: 10px;
          border-radius: 40px;
          margin-top: 20px;
          font-weight: 600;
          color: #2b6e3c;
          cursor: pointer;
        }

        .improve-btn:hover {
          background: #2b6e3c;
          color: white;
        }
      `}</style>
    </div>
  );
};

export default ScoreCard;