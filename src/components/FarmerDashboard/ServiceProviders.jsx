import React, { useState } from 'react';

const ServiceProviders = ({ userData }) => {
  const [activeTab, setActiveTab] = useState('all');
  const [showAll, setShowAll] = useState(false);

  // Sample data - In production, this would come from an API
  const serviceProviders = {
    saccos: [
      { id: 1, name: "Kilimo SACCO", type: "SACCO", status: "Active", joined: "2024-01-15", services: ["Savings", "Loans", "Insurance"], contact: "info@kilimosacco.co.ke", logo: "🏦" },
      { id: 2, name: "Farmers Choice SACCO", type: "SACCO", status: "Active", joined: "2023-11-20", services: ["Agricultural Loans", "Input Financing"], contact: "info@farmerschoice.co.ke", logo: "🏦" }
    ],
    fpos: [
      { id: 3, name: "Kiambu FPO", type: "FPO", status: "Active", joined: "2024-02-01", services: ["Bulk Inputs", "Market Access", "Training"], contact: "kiambufpo@gmail.com", logo: "🌾" },
      { id: 4, name: "Nakuru FPO", type: "FPO", status: "Active", joined: "2023-12-10", services: ["Aggregation", "Storage"], contact: "info@nakurufpo.co.ke", logo: "🌾" }
    ],
    cbo: [
      { id: 5, name: "Githunguri Farmers Group", type: "CBO", status: "Active", joined: "2024-01-20", services: ["Group Savings", "Bulk Purchasing"], contact: "githungurifarmers@gmail.com", logo: "🤝" }
    ],
    cig: [
      { id: 6, name: "Mwihoko Women Group", type: "CIG", status: "Active", joined: "2023-10-05", services: ["Dairy Farming", "Table Banking"], contact: "mwikoko@gmail.com", logo: "👩‍🌾" }
    ],
    cooperatives: [
      { id: 7, name: "Kenya Tea Development Agency", type: "Cooperative", status: "Active", joined: "2023-08-15", services: ["Tea Marketing", "Fertilizer Credit"], contact: "info@ktda.co.ke", logo: "🍵" }
    ],
    creditServices: [
      { id: 8, name: "Agriculture Finance Cooporation", type: "Credit Service", status: "Active", joined: "2024-01-10", services: ["Agricultural Loans", "Equipment Financing"], contact: "agric@kilimobank.co.ke", logo: "💰" },
      { id: 9, name: "Equity Bank - Kilimo", type: "Credit Service", status: "Pending", joined: "2024-02-15", services: ["Farm Input Loans"], contact: "kilimo@equitybank.co.ke", logo: "💰" }
    ],
    privateSector: [
      { id: 10, name: "Twiga Foods", type: "Private Sector", status: "Active", joined: "2024-01-05", services: ["Market Linkage", "Quality Control"], contact: "farmers@twigafoods.com", logo: "🏪" },
      { id: 11, name: "SunCulture", type: "Private Sector", status: "Active", joined: "2023-12-01", services: ["Irrigation Solutions", "Solar Pumps"], contact: "support@sunculture.com", logo: "☀️" }
    ],
    exporters: [
      { id: 12, name: "Kenya Horticultural Exporters", type: "Exporter", status: "Active", joined: "2023-11-10", services: ["Export Certification", "Market Access"], contact: "info@kenyaexporters.co.ke", logo: "📦" }
    ],
    extensionProviders: [
      { id: 13, name: "KALRO Extension Services", type: "Extension", status: "Active", joined: "2023-09-01", services: ["Technical Support", "Training", "Farm Visits"], contact: "extension@kalro.org", logo: "📚" },
      { id: 14, name: "AgriTech Solutions", type: "Extension", status: "Active", joined: "2024-01-20", services: ["Digital Advisory", "Crop Monitoring"], contact: "support@agritech.co.ke", logo: "📱" }
    ],
    other: [
      { id: 15, name: "Kenya Seed Company", type: "Input Provider", status: "Active", joined: "2024-01-25", services: ["Quality Seeds", "Technical Support"], contact: "info@kenyaseed.com", logo: "🌱" }
    ]
  };

  const tabs = [
    { id: 'all', label: 'All Providers', icon: 'fas fa-th-large', count: Object.values(serviceProviders).flat().length },
    { id: 'saccos', label: 'SACCOs', icon: 'fas fa-building', count: serviceProviders.saccos.length },
    { id: 'fpos', label: 'FPOs', icon: 'fas fa-users', count: serviceProviders.fpos.length },
    { id: 'cbo', label: 'CBOs', icon: 'fas fa-handshake', count: serviceProviders.cbo.length },
    { id: 'cig', label: 'CIGs', icon: 'fas fa-female', count: serviceProviders.cig.length },
    { id: 'cooperatives', label: 'Cooperatives', icon: 'fas fa-hand-holding-usd', count: serviceProviders.cooperatives.length },
    { id: 'creditServices', label: 'Credit Services', icon: 'fas fa-credit-card', count: serviceProviders.creditServices.length },
    { id: 'privateSector', label: 'Private Sector', icon: 'fas fa-chart-line', count: serviceProviders.privateSector.length },
    { id: 'exporters', label: 'Exporters', icon: 'fas fa-shipping-fast', count: serviceProviders.exporters.length },
    { id: 'extensionProviders', label: 'Extension Services', icon: 'fas fa-graduation-cap', count: serviceProviders.extensionProviders.length },
    { id: 'other', label: 'Other Providers', icon: 'fas fa-ellipsis-h', count: serviceProviders.other.length }
  ];

  const getProvidersForTab = () => {
    if (activeTab === 'all') {
      return Object.values(serviceProviders).flat();
    }
    return serviceProviders[activeTab] || [];
  };

  const providers = getProvidersForTab();
  const displayedProviders = showAll ? providers : providers.slice(0, 6);

  const getStatusColor = (status) => {
    switch(status) {
      case 'Active': return '#2b6e3c';
      case 'Pending': return '#f0ad4e';
      default: return '#7c9a6e';
    }
  };

  const getProviderTypeIcon = (type) => {
    const icons = {
      'SACCO': '🏦',
      'FPO': '🌾',
      'CBO': '🤝',
      'CIG': '👩‍🌾',
      'Cooperative': '🍵',
      'Credit Service': '💰',
      'Private Sector': '🏪',
      'Exporter': '📦',
      'Extension': '📚',
      'Input Provider': '🌱'
    };
    return icons[type] || '⭐';
  };

  const handleContact = (provider) => {
    if (provider.contact) {
      window.location.href = `mailto:${provider.contact}`;
    } else {
      alert(`Contact ${provider.name} through their official channels.`);
    }
  };

  const handleViewDetails = (provider) => {
    alert(`📋 ${provider.name}\n\nType: ${provider.type}\nServices: ${provider.services.join(', ')}\nJoined: ${provider.joined}\nStatus: ${provider.status}\nContact: ${provider.contact || 'Not available'}`);
  };

  return (
    <div className="service-providers">
      <div className="providers-header">
        <div>
          <h3>
            <i className="fas fa-handshake"></i> 
            My Service Providers
          </h3>
          <p>Organizations and partners supporting your farming journey</p>
        </div>
        <div className="providers-stats">
          <div className="stat-badge">
            <i className="fas fa-check-circle"></i>
            <span>{Object.values(serviceProviders).flat().filter(p => p.status === 'Active').length} Active</span>
          </div>
          <div className="stat-badge pending">
            <i className="fas fa-clock"></i>
            <span>{Object.values(serviceProviders).flat().filter(p => p.status === 'Pending').length} Pending</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="providers-tabs">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <i className={tab.icon}></i>
            <span>{tab.label}</span>
            <span className="tab-count">{tab.count}</span>
          </button>
        ))}
      </div>

      {/* Providers Grid */}
      <div className="providers-grid">
        {displayedProviders.length > 0 ? (
          displayedProviders.map(provider => (
            <div key={provider.id} className={`provider-card ${provider.status === 'Pending' ? 'pending' : ''}`}>
              <div className="provider-header">
                <div className="provider-icon">
                  <span className="provider-emoji">{provider.logo || getProviderTypeIcon(provider.type)}</span>
                </div>
                <div className="provider-info">
                  <h4>{provider.name}</h4>
                  <span className="provider-type">{provider.type}</span>
                </div>
                <div className={`provider-status`} style={{ background: getStatusColor(provider.status) }}>
                  {provider.status}
                </div>
              </div>
              
              <div className="provider-details">
                <div className="detail-item">
                  <i className="fas fa-calendar-alt"></i>
                  <span>Joined: {provider.joined}</span>
                </div>
                <div className="detail-item">
                  <i className="fas fa-tags"></i>
                  <span>{provider.services.slice(0, 3).join(', ')}{provider.services.length > 3 && '...'}</span>
                </div>
                {provider.contact && (
                  <div className="detail-item">
                    <i className="fas fa-envelope"></i>
                    <span className="contact-email">{provider.contact}</span>
                  </div>
                )}
              </div>
              
              <div className="provider-actions">
                <button className="action-btn contact" onClick={() => handleContact(provider)}>
                  <i className="fas fa-envelope"></i> Contact
                </button>
                <button className="action-btn details" onClick={() => handleViewDetails(provider)}>
                  <i className="fas fa-info-circle"></i> Details
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="no-providers">
            <i className="fas fa-users-slash"></i>
            <p>No service providers found in this category</p>
            <button className="browse-btn">Browse Available Providers →</button>
          </div>
        )}
      </div>

      {/* Show More/Less Button */}
      {providers.length > 6 && (
        <div className="show-more-container">
          <button className="show-more-btn" onClick={() => setShowAll(!showAll)}>
            {showAll ? (
              <>Show Less <i className="fas fa-chevron-up"></i></>
            ) : (
              <>Show More ({providers.length - 6} more) <i className="fas fa-chevron-down"></i></>
            )}
          </button>
        </div>
      )}

      {/* Action Buttons */}
      <div className="providers-actions-footer">
        <button className="find-provider-btn">
          <i className="fas fa-search"></i> Find New Service Providers
        </button>
        <button className="recommend-btn">
          <i className="fas fa-star"></i> Recommend a Provider
        </button>
      </div>

      <style>{`
        .service-providers {
          background: white;
          border-radius: 28px;
          padding: 28px;
          margin-top: 32px;
          border: 1px solid #e2efd8;
          animation: fadeInUp 0.4s ease;
        }

        .providers-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 16px;
          margin-bottom: 24px;
        }

        .providers-header h3 {
          font-size: 1.3rem;
          font-weight: 700;
          color: #1a2e17;
          margin-bottom: 8px;
        }

        .providers-header h3 i {
          color: #2b6e3c;
          margin-right: 10px;
        }

        .providers-header p {
          color: #7c9a6e;
          font-size: 0.85rem;
        }

        .providers-stats {
          display: flex;
          gap: 12px;
        }

        .stat-badge {
          padding: 6px 14px;
          border-radius: 40px;
          background: #eef5e9;
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.85rem;
          font-weight: 600;
          color: #2b6e3c;
        }

        .stat-badge.pending {
          background: #fff3e0;
          color: #f0ad4e;
        }

        .providers-tabs {
          display: flex;
          gap: 8px;
          overflow-x: auto;
          padding-bottom: 12px;
          margin-bottom: 24px;
          scrollbar-width: thin;
        }

        .tab-btn {
          padding: 8px 16px;
          background: #fafef7;
          border: 1px solid #e2efd8;
          border-radius: 40px;
          font-weight: 600;
          color: #5e7254;
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          align-items: center;
          gap: 8px;
          white-space: nowrap;
          font-family: 'Inter', sans-serif;
        }

        .tab-btn i {
          font-size: 0.9rem;
        }

        .tab-count {
          background: #eef5e9;
          padding: 2px 8px;
          border-radius: 20px;
          font-size: 0.7rem;
          font-weight: 600;
        }

        .tab-btn:hover {
          background: #eef5e9;
          border-color: #9bc87c;
        }

        .tab-btn.active {
          background: #2b6e3c;
          color: white;
          border-color: #2b6e3c;
        }

        .tab-btn.active .tab-count {
          background: rgba(255,255,255,0.2);
          color: white;
        }

        .providers-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 20px;
          margin-bottom: 24px;
        }

        .provider-card {
          background: #fafef7;
          border-radius: 20px;
          padding: 20px;
          border: 1px solid #e2efd8;
          transition: all 0.2s;
        }

        .provider-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 20px rgba(0,0,0,0.08);
          border-color: #9bc87c;
        }

        .provider-card.pending {
          background: #fffaf0;
          border-left: 4px solid #f0ad4e;
        }

        .provider-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }

        .provider-icon {
          width: 48px;
          height: 48px;
          background: linear-gradient(135deg, #eef5e9, #d9efcd);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .provider-emoji {
          font-size: 1.8rem;
        }

        .provider-info {
          flex: 1;
        }

        .provider-info h4 {
          font-size: 1rem;
          font-weight: 700;
          color: #1a2e17;
          margin-bottom: 4px;
        }

        .provider-type {
          font-size: 0.7rem;
          color: #7c9a6e;
          background: #eef5e9;
          padding: 2px 8px;
          border-radius: 20px;
          display: inline-block;
        }

        .provider-status {
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 0.7rem;
          font-weight: 600;
          color: white;
        }

        .provider-details {
          margin-bottom: 16px;
        }

        .detail-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.8rem;
          color: #5e7254;
          margin-bottom: 8px;
        }

        .detail-item i {
          width: 20px;
          color: #2b6e3c;
        }

        .contact-email {
          font-size: 0.75rem;
          word-break: break-all;
        }

        .provider-actions {
          display: flex;
          gap: 12px;
        }

        .action-btn {
          flex: 1;
          padding: 8px;
          border-radius: 40px;
          font-weight: 600;
          font-size: 0.8rem;
          cursor: pointer;
          transition: all 0.2s;
          font-family: 'Inter', sans-serif;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
        }

        .action-btn.contact {
          background: #2b6e3c;
          border: none;
          color: white;
        }

        .action-btn.contact:hover {
          background: #1f5628;
          transform: translateY(-2px);
        }

        .action-btn.details {
          background: transparent;
          border: 1px solid #d4e4ca;
          color: #5e7254;
        }

        .action-btn.details:hover {
          background: #eef5e9;
          border-color: #2b6e3c;
        }

        .no-providers {
          text-align: center;
          padding: 60px 20px;
          color: #7c9a6e;
        }

        .no-providers i {
          font-size: 3rem;
          margin-bottom: 16px;
          display: block;
        }

        .browse-btn {
          margin-top: 16px;
          background: #2b6e3c;
          color: white;
          border: none;
          padding: 8px 24px;
          border-radius: 40px;
          cursor: pointer;
        }

        .show-more-container {
          text-align: center;
          margin-top: 16px;
        }

        .show-more-btn {
          background: transparent;
          border: none;
          color: #2b6e3c;
          font-weight: 600;
          cursor: pointer;
          padding: 8px 16px;
          transition: all 0.2s;
        }

        .show-more-btn:hover {
          transform: translateY(-2px);
        }

        .providers-actions-footer {
          display: flex;
          gap: 16px;
          justify-content: center;
          margin-top: 24px;
          padding-top: 24px;
          border-top: 1px solid #eef5e9;
        }

        .find-provider-btn, .recommend-btn {
          padding: 10px 24px;
          border-radius: 40px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          font-family: 'Inter', sans-serif;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }

        .find-provider-btn {
          background: #2b6e3c;
          border: none;
          color: white;
        }

        .find-provider-btn:hover {
          background: #1f5628;
          transform: translateY(-2px);
        }

        .recommend-btn {
          background: transparent;
          border: 1px solid #2b6e3c;
          color: #2b6e3c;
        }

        .recommend-btn:hover {
          background: #eef5e9;
          transform: translateY(-2px);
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
          .service-providers {
            padding: 20px;
          }
          
          .providers-header {
            flex-direction: column;
            align-items: flex-start;
          }
          
          .providers-actions-footer {
            flex-direction: column;
          }
          
          .providers-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default ServiceProviders;