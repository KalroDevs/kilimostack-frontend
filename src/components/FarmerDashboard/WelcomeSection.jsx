import React from 'react';

const WelcomeSection = ({ userData }) => {
  const currentHour = new Date().getHours();
  let greeting = 'Good Morning';
  if (currentHour >= 12 && currentHour < 17) greeting = 'Good Afternoon';
  if (currentHour >= 17) greeting = 'Good Evening';

  const farmerName = userData?.name || 'John';

  return (
    <div className="welcome-section">
      <div className="welcome-content">
        <div className="welcome-text">
          <h2>{greeting}, {farmerName}! 👋</h2>
          <p>Welcome back to your digital farm hub. Your farm is thriving!</p>
        </div>
        <div className="welcome-icon">
          <i className="fas fa-tractor"></i>
        </div>
      </div>
      <div className="quick-stats">
        <div className="stat">
          <span className="stat-value">4.5 acres</span>
          <span className="stat-label">Total Land</span>
        </div>
        <div className="stat-divider"></div>
        <div className="stat">
          <span className="stat-value">2 crops</span>
          <span className="stat-label">Active</span>
        </div>
        <div className="stat-divider"></div>
        <div className="stat">
          <span className="stat-value">12</span>
          <span className="stat-label">Livestock</span>
        </div>
      </div>

      <style>{`
        .welcome-section {
          background: linear-gradient(135deg, #2b6e3c 0%, #3c9e4c 100%);
          border-radius: 28px;
          padding: 28px;
          color: white;
          position: relative;
          overflow: hidden;
          transition: transform 0.3s ease;
        }

        .welcome-section:hover {
          transform: translateY(-4px);
        }

        .welcome-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
        }

        .welcome-text h2 {
          font-size: 1.8rem;
          margin-bottom: 8px;
          font-weight: 700;
        }

        .welcome-text p {
          opacity: 0.9;
          font-size: 0.9rem;
        }

        .welcome-icon i {
          font-size: 3.5rem;
          opacity: 0.2;
          color: white;
        }

        .quick-stats {
          display: flex;
          gap: 20px;
          align-items: center;
          background: rgba(255,255,255,0.15);
          border-radius: 20px;
          padding: 16px;
          backdrop-filter: blur(10px);
        }

        .stat {
          flex: 1;
          text-align: center;
        }

        .stat-value {
          display: block;
          font-size: 1.3rem;
          font-weight: 700;
          margin-bottom: 4px;
        }

        .stat-label {
          font-size: 0.75rem;
          opacity: 0.8;
        }

        .stat-divider {
          width: 1px;
          height: 30px;
          background: rgba(255,255,255,0.3);
        }
      `}</style>
    </div>
  );
};

export default WelcomeSection;