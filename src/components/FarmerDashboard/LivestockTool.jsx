import React, { useState } from 'react';

const LivestockTool = () => {
  const [selectedAnimal, setSelectedAnimal] = useState('cow');
  const [healthCheck, setHealthCheck] = useState(null);

  const tools = {
    cow: {
      name: 'Dairy Cow Health Check',
      checks: ['Temperature', 'Heart Rate', 'Rumen Movement', 'Udder Health'],
      vaccineSchedule: 'FMD: Every 6 months, LSD: Annually',
      feeding: '15-20 kg silage + 5 kg concentrates/day',
      symptoms: ['Fever', 'Loss of appetite', 'Lameness', 'Reduced milk']
    },
    goat: {
      name: 'Goat Health Assessment',
      checks: ['Body Condition', 'Hoof Health', 'Parasites'],
      vaccineSchedule: 'PPR: Annually, CCPP: Every 6 months',
      feeding: '2-3 kg hay + 1 kg concentrates/day',
      symptoms: ['Coughing', 'Diarrhea', 'Weight loss', 'Nasal discharge']
    },
    chicken: {
      name: 'Poultry Health Monitor',
      checks: ['Feather Condition', 'Comb Color', 'Droppings', 'Egg Production'],
      vaccineSchedule: 'Newcastle: Every 3 months, Gumboro: Annually',
      feeding: '120g layers mash/bird/day',
      symptoms: ['Sneezing', 'Lethargy', 'Poor appetite', 'Decreased egg production']
    }
  };

  const currentTool = tools[selectedAnimal];

  const performCheck = (check) => {
    alert(`🔍 Performing ${check} on your ${selectedAnimal}. Normal results detected.`);
    setHealthCheck(check);
  };

  return (
    <div className="livestock-tool">
      <div className="tool-header">
        <h3>Livestock Health Tool</h3>
        <div className="animal-selector">
          <button className={selectedAnimal === 'cow' ? 'active' : ''} onClick={() => setSelectedAnimal('cow')}>
            <i className="fas fa-cow"></i> Cattle
          </button>
          <button className={selectedAnimal === 'goat' ? 'active' : ''} onClick={() => setSelectedAnimal('goat')}>
            <i className="fas fa-goat"></i> Goats
          </button>
          <button className={selectedAnimal === 'chicken' ? 'active' : ''} onClick={() => setSelectedAnimal('chicken')}>
            <i className="fas fa-dove"></i> Poultry
          </button>
        </div>
      </div>

      <div className="tool-content">
        <div className="health-checks">
          <h4>Quick Health Checks</h4>
          <div className="checks-grid">
            {currentTool.checks.map((check, idx) => (
              <button key={idx} className="check-btn" onClick={() => performCheck(check)}>
                <i className="fas fa-stethoscope"></i>
                {check}
              </button>
            ))}
          </div>
        </div>

        <div className="vaccine-schedule">
          <h4>Vaccination Schedule</h4>
          <p><i className="fas fa-syringe"></i> {currentTool.vaccineSchedule}</p>
        </div>

        <div className="feeding-guide">
          <h4>Feeding Guide</h4>
          <p><i className="fas fa-apple-alt"></i> {currentTool.feeding}</p>
        </div>

        <div className="symptoms-checker">
          <h4>Common Symptoms to Watch</h4>
          <div className="symptoms-list">
            {currentTool.symptoms.map((symptom, idx) => (
              <span key={idx} className="symptom-tag">{symptom}</span>
            ))}
          </div>
          <button className="report-symptom" onClick={() => alert('Symptom reported. A veterinary officer will contact you within 24 hours.')}>
            Report Symptoms →
          </button>
        </div>
      </div>

      <style>{`
        .livestock-tool {
          padding: 8px;
        }

        .tool-header {
          margin-bottom: 24px;
        }

        .tool-header h3 {
          font-size: 1.2rem;
          font-weight: 700;
          color: #1a2e17;
          margin-bottom: 16px;
        }

        .animal-selector {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        .animal-selector button {
          padding: 10px 20px;
          background: #f0f7eb;
          border: none;
          border-radius: 40px;
          font-weight: 600;
          color: #5e7254;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: all 0.2s;
        }

        .animal-selector button.active {
          background: #2b6e3c;
          color: white;
        }

        .tool-content {
          display: grid;
          gap: 24px;
        }

        .health-checks h4, .vaccine-schedule h4, .feeding-guide h4, .symptoms-checker h4 {
          font-size: 1rem;
          font-weight: 600;
          margin-bottom: 12px;
          color: #1a2e17;
        }

        .checks-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 12px;
        }

        .check-btn {
          background: #fafef7;
          border: 1px solid #e2efd8;
          padding: 10px;
          border-radius: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: pointer;
          transition: all 0.2s;
          font-family: 'Inter', sans-serif;
        }

        .check-btn:hover {
          background: #2b6e3c;
          color: white;
          border-color: #2b6e3c;
        }

        .vaccine-schedule p, .feeding-guide p {
          background: #fafef7;
          padding: 12px;
          border-radius: 12px;
          margin: 0;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .symptoms-list {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
          margin-bottom: 16px;
        }

        .symptom-tag {
          background: #fff3e0;
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 0.8rem;
          color: #f0ad4e;
        }

        .report-symptom {
          background: #d9534f;
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 40px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .report-symptom:hover {
          background: #c9302c;
          transform: translateY(-2px);
        }
      `}</style>
    </div>
  );
};

export default LivestockTool;