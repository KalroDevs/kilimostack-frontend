import React, { useState } from 'react';

const MyLivestock = () => {
  const [livestock] = useState([
    { id: 1, type: 'Dairy Cow', breed: 'Fresian', count: 3, healthStatus: 'Healthy', lastVaccination: '2024-02-10', milk: '15 L/day' },
    { id: 2, type: 'Goats', breed: 'Galla', count: 5, healthStatus: 'Good', lastVaccination: '2024-02-15', milk: 'N/A' },
    { id: 3, type: 'Chicken', breed: 'Kuroiler', count: 12, healthStatus: 'Excellent', lastVaccination: '2024-03-01', eggs: '8/day' }
  ]);

  const [showAddLivestock, setShowAddLivestock] = useState(false);

  return (
    <div className="my-livestock">
      <div className="livestock-header">
        <h3>My Livestock</h3>
        <button className="add-livestock-btn" onClick={() => setShowAddLivestock(!showAddLivestock)}>
          <i className="fas fa-plus"></i> Add Livestock
        </button>
      </div>

      {showAddLivestock && (
        <div className="add-livestock-form">
          <h4>Add New Livestock</h4>
          <div className="form-row">
            <select>
              <option>Select Type</option>
              <option>Dairy Cow</option>
              <option>Beef Cattle</option>
              <option>Goats</option>
              <option>Sheep</option>
              <option>Chicken</option>
            </select>
            <input type="text" placeholder="Breed" />
          </div>
          <div className="form-row">
            <input type="number" placeholder="Quantity" />
            <input type="date" placeholder="Date Acquired" />
          </div>
          <div className="form-actions">
            <button className="submit-livestock">Add</button>
            <button className="cancel-livestock" onClick={() => setShowAddLivestock(false)}>Cancel</button>
          </div>
        </div>
      )}

      <div className="livestock-grid">
        {livestock.map(animal => (
          <div key={animal.id} className="livestock-card">
            <div className="livestock-icon">
              <i className={animal.type === 'Dairy Cow' ? 'fas fa-cow' : animal.type === 'Goats' ? 'fas fa-goat' : 'fas fa-dove'}></i>
            </div>
            <div className="livestock-info">
              <h4>{animal.type}</h4>
              <p>Breed: {animal.breed}</p>
              <p>Count: {animal.count}</p>
              <p>Health: {animal.healthStatus}</p>
              <p>Last Vaccination: {animal.lastVaccination}</p>
              {animal.milk && <p>Milk: {animal.milk}</p>}
              {animal.eggs && <p>Eggs: {animal.eggs}</p>}
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .my-livestock {
          padding: 8px;
        }

        .livestock-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
          flex-wrap: wrap;
          gap: 16px;
        }

        .livestock-header h3 {
          font-size: 1.2rem;
          font-weight: 700;
          color: #1a2e17;
        }

        .add-livestock-btn {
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

        .add-livestock-form {
          background: #fafef7;
          padding: 20px;
          border-radius: 20px;
          margin-bottom: 24px;
          border: 1px solid #e2efd8;
        }

        .livestock-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 20px;
        }

        .livestock-card {
          background: #fafef7;
          border-radius: 20px;
          padding: 20px;
          display: flex;
          gap: 16px;
          transition: all 0.2s;
          border: 1px solid #e2efd8;
        }

        .livestock-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 20px rgba(0,0,0,0.08);
        }

        .livestock-icon i {
          font-size: 2.5rem;
          color: #2b6e3c;
        }

        .livestock-info {
          flex: 1;
        }

        .livestock-info h4 {
          font-size: 1.1rem;
          font-weight: 700;
          margin-bottom: 8px;
          color: #1a2e17;
        }

        .livestock-info p {
          font-size: 0.8rem;
          color: #5e7254;
          margin: 4px 0;
        }
      `}</style>
    </div>
  );
};

export default MyLivestock;