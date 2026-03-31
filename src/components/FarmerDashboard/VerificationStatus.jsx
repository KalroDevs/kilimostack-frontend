import React from 'react';

const VerificationStatus = () => {
  const verificationSteps = [
    { name: 'Identity Verified', status: 'completed', icon: 'fas fa-check-circle' },
    { name: 'Credit Status (BA)', status: 'pending', icon: 'fa-solid fa-money-bill' },
    { name: 'Farm Records', status: 'completed', icon: 'fas fa-check-circle' },
    { name: 'Bank Account', status: 'pending', icon: 'fas fa-clock' }
    
  ];
  
  const completedCount = verificationSteps.filter(step => step.status === 'completed').length;
  const progress = (completedCount / verificationSteps.length) * 100;

  return (
    <div className="verification-status">
      <div className="status-header">
        <i className="fas fa-shield-alt"></i>
        <h3>Verification Status</h3>
      </div>
      <div className="progress-bar-container">
        <div className="progress-bar" style={{ width: `${progress}%` }}></div>
      </div>
      <div className="status-steps">
        {verificationSteps.map((step, idx) => (
          <div key={idx} className={`status-step ${step.status}`}>
            <i className={step.icon}></i>
            <span>{step.name}</span>
          </div>
        ))}
      </div>
      <button className="verify-btn">Complete Verification →</button>

      <style>{`
        .verification-status {
          background: white;
          border-radius: 28px;
          padding: 24px;
          border: 1px solid #e2efd8;
          box-shadow: 0 2px 8px rgba(0,0,0,0.02);
        }

        .status-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 20px;
        }

        .status-header i {
          font-size: 1.8rem;
          color: #2b6e3c;
        }

        .status-header h3 {
          font-size: 1.2rem;
          font-weight: 700;
          color: #1a2e17;
        }

        .progress-bar-container {
          background: #eef5e9;
          border-radius: 10px;
          height: 8px;
          margin-bottom: 20px;
          overflow: hidden;
        }

        .progress-bar {
          background: linear-gradient(90deg, #2b6e3c, #4cae4c);
          height: 100%;
          border-radius: 10px;
          transition: width 0.3s ease;
        }

        .status-steps {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 20px;
        }

        .status-step {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 0.9rem;
        }

        .status-step.completed i {
          color: #2b6e3c;
        }

        .status-step.pending i {
          color: #f0ad4e;
        }

        .status-step span {
          color: #5e7254;
        }

        .verify-btn {
          width: 100%;
          background: #f0f7eb;
          border: none;
          padding: 10px;
          border-radius: 40px;
          font-weight: 600;
          color: #2b6e3c;
          cursor: pointer;
          transition: all 0.2s;
        }

        .verify-btn:hover {
          background: #2b6e3c;
          color: white;
        }
      `}</style>
    </div>
  );
};

export default VerificationStatus;