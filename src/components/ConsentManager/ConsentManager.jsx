import React, { useState } from 'react';

const ConsentManager = () => {
  const [consents, setConsents] = useState([
    { id: 1, provider: 'Agriculture Finance Cooporation', purpose: 'Credit Assessment', scope: ['Financial Data', 'Farm Data'], status: 'active', granted: '2024-03-01', expires: '2025-03-01' },
    { id: 2, provider: 'AgriTech Analytics', purpose: 'Farm Insights', scope: ['Crop Data', 'Soil Data'], status: 'active', granted: '2024-02-15', expires: '2024-08-15' },
    { id: 3, provider: 'Kenya Seed Co', purpose: 'Subsidy Distribution', scope: ['Contact Info', 'Land Data'], status: 'expiring', granted: '2024-01-10', expires: '2024-04-10' }
  ]);

  const revokeConsent = (id) => {
    if (window.confirm('Are you sure you want to revoke this consent?')) {
      setConsents(consents.filter(c => c.id !== id));
      alert('Consent revoked successfully');
    }
  };

  const extendConsent = (id) => {
    alert('Consent extension request sent. You will be notified once approved.');
  };

  return (
    <div className="consent-manager">
      <div className="consent-header">
        <h2><i className="fas fa-lock"></i> Consent Manager</h2>
        <p>Control who can access your data and for what purpose</p>
      </div>

      <div className="consent-stats">
        <div className="stat-card">
          <div className="stat-number">{consents.length}</div>
          <div className="stat-label">Active Consents</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{consents.filter(c => c.status === 'expiring').length}</div>
          <div className="stat-label">Expiring Soon</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">100%</div>
          <div className="stat-label">Your Data Control</div>
        </div>
      </div>

      <div className="consents-list">
        {consents.map(consent => (
          <div key={consent.id} className={`consent-item ${consent.status}`}>
            <div className="consent-header-info">
              <h3>{consent.provider}</h3>
              <span className={`status-badge ${consent.status}`}>
                {consent.status === 'active' ? 'Active' : 'Expiring Soon'}
              </span>
            </div>
            <p className="consent-purpose"><strong>Purpose:</strong> {consent.purpose}</p>
            <div className="consent-scope">
              <strong>Data Shared:</strong>
              <div className="scope-tags">
                {consent.scope.map((item, idx) => (
                  <span key={idx} className="scope-tag">{item}</span>
                ))}
              </div>
            </div>
            <div className="consent-dates">
              <span>Granted: {consent.granted}</span>
              <span>Expires: {consent.expires}</span>
            </div>
            <div className="consent-actions">
              <button className="revoke-btn" onClick={() => revokeConsent(consent.id)}>
                Revoke Access
              </button>
              {consent.status === 'expiring' && (
                <button className="extend-btn" onClick={() => extendConsent(consent.id)}>
                  Extend Consent
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="consent-history">
        <h3>Consent History</h3>
        <div className="history-item">
          <i className="fas fa-history"></i>
          <div>
            <p>Data shared with Stanbic Bank - Credit Assessment</p>
            <small>March 1, 2025</small>
          </div>
        </div>
        <div className="history-item">
          <i className="fas fa-history"></i>
          <div>
            <p>Data shared with AgriBora - Farm Insights</p>
            <small>February 15, 2025</small>
          </div>
        </div>
      </div>

      <style>{`
        .consent-manager {
          padding: 20px 0;
        }

        .consent-header {
          margin-bottom: 32px;
        }

        .consent-header h2 {
          font-size: 1.8rem;
          font-weight: 800;
          color: #1a2e17;
          margin-bottom: 8px;
        }

        .consent-header p {
          color: #5e7254;
        }

        .consent-stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 20px;
          margin-bottom: 32px;
        }

        .stat-card {
          background: white;
          border-radius: 20px;
          padding: 24px;
          text-align: center;
          border: 1px solid #e2efd8;
        }

        .stat-number {
          font-size: 2rem;
          font-weight: 800;
          color: #2b6e3c;
        }

        .stat-label {
          color: #7c9a6e;
          margin-top: 4px;
        }

        .consents-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
          margin-bottom: 32px;
        }

        .consent-item {
          background: white;
          border-radius: 20px;
          padding: 24px;
          border: 1px solid #e2efd8;
          transition: all 0.2s;
        }

        .consent-item.expiring {
          border-left: 4px solid #f0ad4e;
        }

        .consent-header-info {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
          flex-wrap: wrap;
          gap: 12px;
        }

        .consent-header-info h3 {
          font-size: 1.2rem;
          font-weight: 700;
          color: #1a2e17;
        }

        .status-badge {
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 600;
        }

        .status-badge.active {
          background: #e8f5e9;
          color: #2b6e3c;
        }

        .status-badge.expiring {
          background: #fff3e0;
          color: #f0ad4e;
        }

        .consent-purpose {
          margin-bottom: 12px;
          color: #5e7254;
        }

        .consent-scope {
          margin-bottom: 12px;
        }

        .scope-tags {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
          margin-top: 6px;
        }

        .scope-tag {
          background: #f0f7eb;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 0.75rem;
          color: #2b6e3c;
        }

        .consent-dates {
          display: flex;
          gap: 20px;
          font-size: 0.8rem;
          color: #7c9a6e;
          margin-bottom: 16px;
        }

        .consent-actions {
          display: flex;
          gap: 12px;
        }

        .revoke-btn, .extend-btn {
          padding: 8px 20px;
          border-radius: 40px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .revoke-btn {
          background: #fff5f5;
          border: 1px solid #ffcccc;
          color: #d9534f;
        }

        .revoke-btn:hover {
          background: #d9534f;
          color: white;
        }

        .extend-btn {
          background: #2b6e3c;
          border: none;
          color: white;
        }

        .consent-history {
          background: white;
          border-radius: 20px;
          padding: 24px;
          border: 1px solid #e2efd8;
        }

        .consent-history h3 {
          margin-bottom: 16px;
        }

        .history-item {
          display: flex;
          gap: 12px;
          padding: 12px;
          border-bottom: 1px solid #eef5e9;
        }

        .history-item i {
          color: #7c9a6e;
          font-size: 1.2rem;
        }
      `}</style>
    </div>
  );
};

export default ConsentManager;