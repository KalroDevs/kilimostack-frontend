import React, { useState } from 'react';

const CropCalendar = () => {
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  const activities = {
    'Maize': {
      'Jan': ['Land Preparation', 'Planning'],
      'Feb': ['Planting', 'Fertilizer Application'],
      'Mar': ['Weeding', 'Pest Control'],
      'Apr': ['Irrigation', 'Top Dressing'],
      'May': ['Monitoring', 'Disease Control'],
      'Jun': ['Harvest Preparation'],
      'Jul': ['Harvesting', 'Drying'],
      'Aug': ['Storage', 'Marketing'],
      'Sep': ['Post-harvest Processing'],
      'Oct': ['Land Preparation'],
      'Nov': ['Planting (Short rains)'],
      'Dec': ['Weeding']
    },
    'Beans': {
      'Mar': ['Planting'],
      'Apr': ['Weeding'],
      'May': ['Pest Control'],
      'Jun': ['Harvesting']
    }
  };

  const getActivitiesForMonth = () => {
    const month = months[selectedMonth];
    const monthActivities = [];
    for (const [crop, schedule] of Object.entries(activities)) {
      if (schedule[month]) {
        monthActivities.push({ crop, tasks: schedule[month] });
      }
    }
    return monthActivities;
  };

  return (
    <div className="crop-calendar">
      <div className="calendar-header">
        <h3>Crop Calendar</h3>
        <div className="month-selector">
          <button onClick={() => setSelectedMonth((selectedMonth - 1 + 12) % 12)}>
            <i className="fas fa-chevron-left"></i>
          </button>
          <span className="current-month">{months[selectedMonth]}</span>
          <button onClick={() => setSelectedMonth((selectedMonth + 1) % 12)}>
            <i className="fas fa-chevron-right"></i>
          </button>
        </div>
      </div>

      <div className="calendar-content">
        {getActivitiesForMonth().length > 0 ? (
          getActivitiesForMonth().map((item, idx) => (
            <div key={idx} className="activity-card">
              <div className="activity-crop">
                <i className="fas fa-seedling"></i>
                <span>{item.crop}</span>
              </div>
              <div className="activity-tasks">
                {item.tasks.map((task, taskIdx) => (
                  <span key={taskIdx} className="task-badge">{task}</span>
                ))}
              </div>
            </div>
          ))
        ) : (
          <div className="no-activities">
            <i className="fas fa-calendar-day"></i>
            <p>No scheduled activities for {months[selectedMonth]}</p>
            <small>Check back later for updates</small>
          </div>
        )}
      </div>

      <div className="calendar-tips">
        <i className="fas fa-lightbulb"></i>
        <p>Tip: {months[selectedMonth]} is ideal for {months[selectedMonth] === 'Mar' ? 'planting maize and beans' : 
          months[selectedMonth] === 'Jun' ? 'harvesting early crops' :
          months[selectedMonth] === 'Oct' ? 'land preparation for short rains' :
          'maintaining your crops'}</p>
      </div>

      <style>{`
        .crop-calendar {
          padding: 8px;
        }

        .calendar-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
          flex-wrap: wrap;
          gap: 16px;
        }

        .calendar-header h3 {
          font-size: 1.2rem;
          font-weight: 700;
          color: #1a2e17;
        }

        .month-selector {
          display: flex;
          align-items: center;
          gap: 16px;
          background: #f0f7eb;
          padding: 6px 16px;
          border-radius: 40px;
        }

        .month-selector button {
          background: transparent;
          border: none;
          cursor: pointer;
          color: #2b6e3c;
          font-size: 1rem;
          padding: 4px 8px;
          border-radius: 50%;
          transition: all 0.2s;
        }

        .month-selector button:hover {
          background: white;
        }

        .current-month {
          font-weight: 700;
          color: #2b6e3c;
          min-width: 60px;
          text-align: center;
        }

        .calendar-content {
          min-height: 200px;
        }

        .activity-card {
          background: #fafef7;
          border-radius: 16px;
          padding: 16px;
          margin-bottom: 12px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          border-left: 4px solid #2b6e3c;
        }

        .activity-crop {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .activity-crop i {
          font-size: 1.2rem;
          color: #2b6e3c;
        }

        .activity-crop span {
          font-weight: 600;
          color: #1a2e17;
        }

        .activity-tasks {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }

        .task-badge {
          background: #eef5e9;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 0.8rem;
          color: #2b6e3c;
        }

        .no-activities {
          text-align: center;
          padding: 40px;
          color: #7c9a6e;
        }

        .no-activities i {
          font-size: 2rem;
          margin-bottom: 12px;
        }

        .calendar-tips {
          margin-top: 24px;
          padding: 16px;
          background: #fff9e6;
          border-radius: 16px;
          display: flex;
          align-items: center;
          gap: 12px;
          border-left: 4px solid #f5bc42;
        }

        .calendar-tips i {
          font-size: 1.2rem;
          color: #f5bc42;
        }

        .calendar-tips p {
          margin: 0;
          font-size: 0.85rem;
          color: #5e7254;
        }
      `}</style>
    </div>
  );
};

export default CropCalendar;