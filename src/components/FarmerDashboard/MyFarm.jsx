import React, { useState } from 'react';
import MyCrops from './MyCropsApi';
import MyLivestock from './MyLivestockApi';
import CropCalendar from './CropCalendar';
import LivestockTool from './LivestockTool';
import RecentAdvisories from './RecentAdvisories';

const MyFarm = () => {
  const [activeTab, setActiveTab] = useState('crops');

  const tabs = [
    { id: 'crops', label: 'My Crops', icon: 'fas fa-seedling' },
    { id: 'livestock', label: 'My Livestock', icon: 'fas fa-paw' },
    { id: 'calendar', label: 'Crop Calendar', icon: 'fas fa-calendar-alt' },
    { id: 'livestock-tool', label: 'Livestock Tool', icon: 'fas fa-syringe' },
    { id: 'advisories', label: 'Recent Advisories', icon: 'fas fa-bell' }
  ];

  const renderContent = () => {
    switch(activeTab) {
      case 'crops':
        return <MyCrops />;
      case 'livestock':
        return <MyLivestock />;
      case 'calendar':
        return <CropCalendar />;
      case 'livestock-tool':
        return <LivestockTool />;
      case 'advisories':
        return <RecentAdvisories />;
      default:
        return <MyCrops />;
    }
  };

  return (
    <div className="my-farm">
      <div className="farm-header">
        <i className="fas fa-farm"></i>
        <h2>My Farm Management</h2>
      </div>
      <div className="farm-tabs">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`farm-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <i className={tab.icon}></i>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>
      <div className="farm-content">
        {renderContent()}
      </div>

      <style>{`
        .my-farm {
          background: white;
          border-radius: 28px;
          padding: 28px;
          border: 1px solid #e2efd8;
          margin-top: 20px;
        }

        .farm-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 24px;
        }

        .farm-header i {
          font-size: 2rem;
          color: #2b6e3c;
        }

        .farm-header h2 {
          font-size: 1.5rem;
          font-weight: 800;
          color: #1a2e17;
        }

        .farm-tabs {
          display: flex;
          gap: 12px;
          margin-bottom: 28px;
          flex-wrap: wrap;
          border-bottom: 2px solid #eef5e9;
          padding-bottom: 12px;
        }

        .farm-tab {
          background: transparent;
          border: none;
          padding: 8px 20px;
          border-radius: 40px;
          font-weight: 600;
          color: #5e7254;
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          align-items: center;
          gap: 8px;
          font-family: 'Inter', sans-serif;
        }

        .farm-tab i {
          font-size: 1rem;
        }

        .farm-tab:hover {
          background: #f0f7eb;
          color: #2b6e3c;
        }

        .farm-tab.active {
          background: #2b6e3c;
          color: white;
        }

        .farm-content {
          animation: fadeIn 0.3s ease;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default MyFarm;
