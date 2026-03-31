import React from 'react';
import WelcomeSection from './WelcomeSection';
import VerificationStatus from './VerificationStatus';
import WeatherInsights from './WeatherInsights';
import RecentTransactions from './RecentTransactions';
import ActiveConsents from './ActiveConsents';
import ScoreCard from './ScoreCard';
import MyFarm from './MyFarm';
import ServiceProviders from './ServiceProviders';

const FarmerDashboard = ({ userData }) => {
  return (
    <div className="farmer-dashboard">
      {/* Header Section */}
      <div className="dashboard-header-grid">
        <WelcomeSection userData={userData} />
        <VerificationStatus userData={userData} />
        <WeatherInsights />
      </div>

      {/* Main Dashboard Grid */}
      <div className="dashboard-main-grid">
        <RecentTransactions userData={userData} />
        <ActiveConsents userData={userData} />
        <ScoreCard userData={userData} />
      </div>

      {/* My Farm Section */}
      <MyFarm userData={userData} />

      {/* Service Providers Section */}
      <ServiceProviders userData={userData} />

      <style>{`
        .farmer-dashboard {
          padding: 0 0 40px 0;
          animation: fadeInUp 0.4s ease;
        }

        .dashboard-header-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 24px;
          margin-bottom: 32px;
        }

        .dashboard-main-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 24px;
          margin-bottom: 40px;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 768px) {
          .dashboard-header-grid,
          .dashboard-main-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default FarmerDashboard;