import React from 'react';

const RecentTransactions = () => {
  const transactions = [
    { id: 1, type: 'Tractor Services', amount: '+ KSh 5,000', date: '2026-02-28', status: 'completed', crop: '0.4 Acres' },
    { id: 2, type: 'Fertilizer Subsidy', amount: '- KSh 2,500', date: '2026-03-25', status: 'completed', vendor: 'NCPB' },
    { id: 3, type: 'Insurance Payout', amount: '+ KSh 8,200', date: '2025-08-20', status: 'pending', policy: 'Crop Cover' },
    { id: 4, type: 'Solar Irrigation', amount: '- KSh 25,000', date: '2024-03-18', status: 'completed', item: 'Sunculture' }
  ];

  return (
    <div className="recent-transactions">
      <div className="section-header">
        <i className="fas fa-history"></i>
        <h3>Recent Transactions</h3>
        <button className="view-all">View All →</button>
      </div>
      <div className="transactions-list">
        {transactions.map(trans => (
          <div key={trans.id} className={`transaction-item ${trans.status}`}>
            <div className="transaction-icon">
              <i className={trans.amount.includes('+') ? 'fas fa-arrow-up' : 'fas fa-arrow-down'}></i>
            </div>
            <div className="transaction-details">
              <span className="transaction-type">{trans.type}</span>
              <span className="transaction-meta">
                {trans.crop || trans.vendor || trans.item || trans.policy}
              </span>
            </div>
            <div className="transaction-amount" style={{ color: trans.amount.includes('+') ? '#2b6e3c' : '#d9534f' }}>
              {trans.amount}
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .recent-transactions {
          background: white;
          border-radius: 28px;
          padding: 24px;
          border: 1px solid #e2efd8;
        }

        .section-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 20px;
          flex-wrap: wrap;
        }

        .section-header i {
          font-size: 1.5rem;
          color: #2b6e3c;
        }

        .section-header h3 {
          font-size: 1.2rem;
          font-weight: 700;
          color: #1a2e17;
          flex: 1;
        }

        .view-all {
          background: transparent;
          border: none;
          color: #2b6e3c;
          font-weight: 600;
          cursor: pointer;
          font-size: 0.85rem;
        }

        .transactions-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .transaction-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px;
          background: #fafef7;
          border-radius: 16px;
          transition: all 0.2s;
        }

        .transaction-item:hover {
          background: #f0f7eb;
          transform: translateX(4px);
        }

        .transaction-icon i {
          font-size: 1.2rem;
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: white;
          border-radius: 50%;
          color: #2b6e3c;
        }

        .transaction-details {
          flex: 1;
        }

        .transaction-type {
          display: block;
          font-weight: 600;
          color: #1a2e17;
          font-size: 0.9rem;
        }

        .transaction-meta {
          font-size: 0.75rem;
          color: #7c9a6e;
        }

        .transaction-amount {
          font-weight: 700;
          font-size: 0.9rem;
        }

        .transaction-item.pending {
          opacity: 0.7;
        }
      `}</style>
    </div>
  );
};

export default RecentTransactions;