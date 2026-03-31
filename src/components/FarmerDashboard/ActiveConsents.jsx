import React, { useState } from 'react';

const ActiveConsents = () => {
  const [consents, setConsents] = useState([
    { id: 1, provider: 'Stanbic Bank', purpose: 'Credit Assessment', status: 'active', date: '2024-03-01' },
    { id: 2, provider: 'AgriBora Ltd', purpose: 'Farm Analytics', status: 'active', date: '2024-02-15' },
    { id: 3, provider: 'Kenya Seed Co', purpose: 'Subsidy Distribution', status: 'expiring', date: '2024-04-01' },
    { id: 4, provider: 'Hello Tractor', purpose: 'Mechanization', status: 'active', date: '2024-02-15' },
  ]);

  const revokeConsent = (id) => {
    if (window.confirm('Are you sure you want to revoke this consent?')) {
      setConsents(consents.filter(c => c.id !== id));
      alert('Consent revoked successfully');
    }
  };

  return (
    <div className="active-consents">
      <div className="section-header">
        <i className="fas fa-lock"></i>
        <h3>Active Consents</h3>
        <button className="manage-all">Manage All →</button>
      </div>
      <div className="consents-list">
        {consents.map(consent => (
          <div key={consent.id} className={`consent-item ${consent.status}`}>
            <div className="consent-info">
              <div className="consent-provider">
                <i className="fas fa-building"></i>
                <span>{consent.provider}</span>
              </div>
              <div className="consent-purpose">{consent.purpose}</div>
              <div className="consent-date">Granted: {consent.date}</div>
            </div>
            <button 
              className="revoke-btn"
              onClick={() => revokeConsent(consent.id)}
            >
              Revoke
            </button>
          </div>
        ))}
      </div>

      <style>{`
        .active-consents {
          background: white;
          border-radius: 28px;
          padding: 24px;
          border: 1px solid #e2efd8;
        }

        .consents-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .consent-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px;
          background: #fafef7;
          border-radius: 16px;
          border-left: 4px solid #2b6e3c;
        }

        .consent-item.expiring {
          border-left-color: #f0ad4e;
          background: #fff9f0;
        }

        .consent-info {
          flex: 1;
        }

        .consent-provider {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 6px;
        }

        .consent-provider i {
          color: #2b6e3c;
        }

        .consent-provider span {
          font-weight: 600;
          color: #1a2e17;
        }

        .consent-purpose {
          font-size: 0.85rem;
          color: #5e7254;
          margin-bottom: 4px;
        }

        .consent-date {
          font-size: 0.7rem;
          color: #7c9a6e;
        }

        .revoke-btn {
          background: #fff5f5;
          border: 1px solid #ffcccc;
          padding: 6px 16px;
          border-radius: 20px;
          color: #d9534f;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .revoke-btn:hover {
          background: #d9534f;
          color: white;
          border-color: #d9534f;
        }
      `}</style>
    </div>
  );
};

export default ActiveConsents;