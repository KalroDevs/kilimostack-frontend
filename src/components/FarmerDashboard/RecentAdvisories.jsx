import React from 'react';

const RecentAdvisories = () => {
  const advisories = [
    {
      id: 1,
      type: 'weather',
      icon: 'fas fa-cloud-rain',
      title: 'Weather Alert',
      message: 'Heavy rains expected in your area over the next 3 days. Ensure proper drainage and harvest ready crops.',
      date: '2024-03-30',
      priority: 'high',
      action: 'Prepare drainage systems'
    },
    {
      id: 2,
      type: 'pest',
      icon: 'fas fa-bug',
      title: 'Pest Alert',
      message: 'Increased Fall Armyworm activity reported in neighboring farms. Inspect your maize crop immediately.',
      date: '2024-03-28',
      priority: 'high',
      action: 'Inspect and report'
    },
    {
      id: 3,
      type: 'market',
      icon: 'fas fa-chart-line',
      title: 'Market Update',
      message: 'Maize prices expected to rise by 15% next week. Consider timing your sales strategically.',
      date: '2024-03-27',
      priority: 'medium',
      action: 'Plan harvest timing'
    },
    {
      id: 4,
      type: 'fertilizer',
      icon: 'fas fa-seedling',
      title: 'Fertilizer Application',
      message: 'Optimal time for top dressing your maize crop. Apply CAN fertilizer this week.',
      date: '2024-03-26',
      priority: 'medium',
      action: 'Apply fertilizer'
    }
  ];

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return '#d9534f';
      case 'medium': return '#f0ad4e';
      default: return '#5bc0de';
    }
  };

  const getIconColor = (type) => {
    switch(type) {
      case 'weather': return '#5bc0de';
      case 'pest': return '#d9534f';
      case 'market': return '#2b6e3c';
      default: return '#f5bc42';
    }
  };

  return (
    <div className="recent-advisories">
      <div className="advisories-header">
        <h3>Recent Advisories & Alerts</h3>
        <button className="view-all-advisories">View All →</button>
      </div>

      <div className="advisories-list">
        {advisories.map(advisory => (
          <div key={advisory.id} className={`advisory-card priority-${advisory.priority}`}>
            <div className="advisory-icon" style={{ color: getIconColor(advisory.type) }}>
              <i className={advisory.icon}></i>
            </div>
            <div className="advisory-content">
              <div className="advisory-title">
                <h4>{advisory.title}</h4>
                <span className="advisory-date">{advisory.date}</span>
              </div>
              <p>{advisory.message}</p>
              <div className="advisory-action">
                <span className="priority-badge" style={{ background: getPriorityColor(advisory.priority) }}>
                  {advisory.priority.toUpperCase()}
                </span>
                <button className="action-btn" onClick={() => alert(`Action: ${advisory.action}`)}>
                  {advisory.action} →
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="advisory-subscribe">
        <i className="fas fa-bell"></i>
        <p>Get instant alerts via SMS and WhatsApp</p>
        <button className="subscribe-btn">Subscribe to Alerts</button>
      </div>

      <style>{`
        .recent-advisories {
          padding: 8px;
        }

        .advisories-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          flex-wrap: wrap;
          gap: 12px;
        }

        .advisories-header h3 {
          font-size: 1.2rem;
          font-weight: 700;
          color: #1a2e17;
        }

        .view-all-advisories {
          background: transparent;
          border: none;
          color: #2b6e3c;
          font-weight: 600;
          cursor: pointer;
        }

        .advisories-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-bottom: 24px;
        }

        .advisory-card {
          background: #fafef7;
          border-radius: 20px;
          padding: 16px;
          display: flex;
          gap: 16px;
          border-left: 4px solid;
          transition: all 0.2s;
        }

        .advisory-card.priority-high {
          border-left-color: #d9534f;
          background: #fff5f5;
        }

        .advisory-card.priority-medium {
          border-left-color: #f0ad4e;
          background: #fffaf0;
        }

        .advisory-card:hover {
          transform: translateX(4px);
        }

        .advisory-icon i {
          font-size: 1.5rem;
        }

        .advisory-content {
          flex: 1;
        }

        .advisory-title {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
          flex-wrap: wrap;
          gap: 8px;
        }

        .advisory-title h4 {
          font-size: 1rem;
          font-weight: 700;
          color: #1a2e17;
          margin: 0;
        }

        .advisory-date {
          font-size: 0.7rem;
          color: #7c9a6e;
        }

        .advisory-content p {
          font-size: 0.85rem;
          color: #5e7254;
          margin-bottom: 12px;
          line-height: 1.4;
        }

        .advisory-action {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        .priority-badge {
          padding: 4px 10px;
          border-radius: 20px;
          font-size: 0.65rem;
          font-weight: 700;
          color: white;
        }

        .action-btn {
          background: transparent;
          border: none;
          color: #2b6e3c;
          font-weight: 600;
          font-size: 0.8rem;
          cursor: pointer;
          transition: all 0.2s;
        }

        .action-btn:hover {
          transform: translateX(4px);
        }

        .advisory-subscribe {
          background: linear-gradient(135deg, #2b6e3c 0%, #3c9e4c 100%);
          border-radius: 20px;
          padding: 20px;
          text-align: center;
          color: white;
        }

        .advisory-subscribe i {
          font-size: 2rem;
          margin-bottom: 8px;
          display: block;
        }

        .advisory-subscribe p {
          margin-bottom: 12px;
        }

        .subscribe-btn {
          background: white;
          border: none;
          padding: 8px 24px;
          border-radius: 40px;
          font-weight: 600;
          color: #2b6e3c;
          cursor: pointer;
          transition: all 0.2s;
        }

        .subscribe-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }
      `}</style>
    </div>
  );
};

export default RecentAdvisories;