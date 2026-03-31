import React, { useState } from 'react';

const MyCrops = () => {
  const [crops] = useState([
    { 
      id: 1, 
      name: 'Maize', 
      variety: 'H614', 
      area: '2.5 acres', 
      plantingDate: '2024-02-15',
      expectedHarvest: '2024-06-15',
      status: 'Growing',
      health: 'Good',
      progress: 45
    },
    { 
      id: 2, 
      name: 'Beans', 
      variety: 'Rosecoco', 
      area: '2.0 acres', 
      plantingDate: '2024-03-01',
      expectedHarvest: '2024-06-01',
      status: 'Germinating',
      health: 'Excellent',
      progress: 25
    }
  ]);

  const [showAddCrop, setShowAddCrop] = useState(false);

  const getStatusColor = (status) => {
    switch(status) {
      case 'Growing': return '#2b6e3c';
      case 'Germinating': return '#f0ad4e';
      default: return '#5bc0de';
    }
  };

  const getHealthColor = (health) => {
    switch(health) {
      case 'Excellent': return '#2b6e3c';
      case 'Good': return '#5bc0de';
      default: return '#f0ad4e';
    }
  };

  return (
    <div className="my-crops">
      <div className="crops-header">
        <h3>Current Crops</h3>
        <button className="add-crop-btn" onClick={() => setShowAddCrop(!showAddCrop)}>
          <i className="fas fa-plus"></i> Add New Crop
        </button>
      </div>

      {showAddCrop && (
        <div className="add-crop-form">
          <h4>Add New Crop</h4>
          <div className="form-row">
            <input type="text" placeholder="Crop Name" />
            <input type="text" placeholder="Variety" />
          </div>
          <div className="form-row">
            <input type="text" placeholder="Area (acres)" />
            <input type="date" placeholder="Planting Date" />
          </div>
          <div className="form-actions">
            <button className="submit-crop">Add Crop</button>
            <button className="cancel-crop" onClick={() => setShowAddCrop(false)}>Cancel</button>
          </div>
        </div>
      )}

      <div className="crops-grid">
        {crops.map(crop => (
          <div key={crop.id} className="crop-card">
            <div className="crop-icon">
              <i className="fas fa-seedling"></i>
            </div>
            <div className="crop-info">
              <h4>{crop.name}</h4>
              <p>Variety: {crop.variety}</p>
              <p>Area: {crop.area}</p>
              <p>Planted: {crop.plantingDate}</p>
              <p>Harvest: {crop.expectedHarvest}</p>
            </div>
            <div className="crop-status">
              <div className="status-badge" style={{ background: getStatusColor(crop.status) }}>
                {crop.status}
              </div>
              <div className="health-badge" style={{ background: getHealthColor(crop.health) }}>
                {crop.health}
              </div>
              <div className="progress-section">
                <span>Growth Progress</span>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${crop.progress}%` }}></div>
                </div>
                <span className="progress-value">{crop.progress}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .my-crops {
          padding: 8px;
        }

        .crops-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
          flex-wrap: wrap;
          gap: 16px;
        }

        .crops-header h3 {
          font-size: 1.2rem;
          font-weight: 700;
          color: #1a2e17;
        }

        .add-crop-btn {
          background: #2b6e3c;
          color: white;
          border: none;
          padding: 8px 20px;
          border-radius: 40px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .add-crop-form {
          background: #fafef7;
          padding: 20px;
          border-radius: 20px;
          margin-bottom: 24px;
          border: 1px solid #e2efd8;
        }

        .add-crop-form h4 {
          margin-bottom: 16px;
          color: #1a2e17;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          margin-bottom: 16px;
        }

        .form-row input {
          padding: 10px 16px;
          border: 1px solid #d4e4ca;
          border-radius: 40px;
          font-family: 'Inter', sans-serif;
        }

        .form-actions {
          display: flex;
          gap: 12px;
          justify-content: flex-end;
        }

        .submit-crop, .cancel-crop {
          padding: 8px 24px;
          border-radius: 40px;
          font-weight: 600;
          cursor: pointer;
        }

        .submit-crop {
          background: #2b6e3c;
          color: white;
          border: none;
        }

        .cancel-crop {
          background: transparent;
          border: 1px solid #d4e4ca;
          color: #5e7254;
        }

        .crops-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 20px;
        }

        .crop-card {
          background: #fafef7;
          border-radius: 20px;
          padding: 20px;
          display: flex;
          gap: 16px;
          transition: all 0.2s;
          border: 1px solid #e2efd8;
        }

        .crop-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 20px rgba(0,0,0,0.08);
        }

        .crop-icon i {
          font-size: 2.5rem;
          color: #2b6e3c;
        }

        .crop-info {
          flex: 1;
        }

        .crop-info h4 {
          font-size: 1.1rem;
          font-weight: 700;
          margin-bottom: 8px;
          color: #1a2e17;
        }

        .crop-info p {
          font-size: 0.8rem;
          color: #5e7254;
          margin: 4px 0;
        }

        .crop-status {
          min-width: 120px;
          text-align: center;
        }

        .status-badge, .health-badge {
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 0.7rem;
          font-weight: 600;
          color: white;
          margin-bottom: 8px;
          display: inline-block;
        }

        .progress-section {
          margin-top: 12px;
        }

        .progress-section span {
          font-size: 0.7rem;
          color: #5e7254;
          display: block;
          margin-bottom: 4px;
        }

        .progress-bar {
          background: #eef5e9;
          height: 6px;
          border-radius: 3px;
          overflow: hidden;
        }

        .progress-fill {
          background: linear-gradient(90deg, #2b6e3c, #4cae4c);
          height: 100%;
          border-radius: 3px;
          transition: width 0.3s;
        }

        .progress-value {
          font-size: 0.7rem;
          font-weight: 600;
          margin-top: 4px;
          color: #2b6e3c;
        }

        @media (max-width: 768px) {
          .form-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default MyCrops;