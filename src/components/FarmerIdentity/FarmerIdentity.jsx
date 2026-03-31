import React from 'react';

const FarmerIdentity = () => {
  const farmerInfo = {
    name: 'John Mwangi',
    farmerId: 'KE-001-2345-6789',
    nationalId: '12345678',
    phone: '+254 712 345 678',
    email: 'john.mwangi@example.com',
    county: 'Kiambu',
    subCounty: 'Githunguri',
    village: 'Githunguri',
    landSize: '4.5 acres',
    registrationDate: '2024-01-15',
    verificationStatus: 'Verified'
  };

  return (
    <div className="farmer-identity">
      <div className="identity-header">
        <h2><i className="fas fa-id-card"></i> My Digital Identity</h2>
        <button className="edit-profile-btn">Edit Profile</button>
      </div>

      <div className="identity-card">
        <div className="identity-photo">
          <i className="fas fa-user-circle"></i>
        </div>
        <div className="identity-details">
          <div className="details-grid">
            <div className="detail-item">
              <label>Full Name</label>
              <p>{farmerInfo.name}</p>
            </div>
            <div className="detail-item">
              <label>Farmer ID</label>
              <p>{farmerInfo.farmerId}</p>
            </div>
            <div className="detail-item">
              <label>National ID</label>
              <p>{farmerInfo.nationalId}</p>
            </div>
            <div className="detail-item">
              <label>Phone Number</label>
              <p>{farmerInfo.phone}</p>
            </div>
            <div className="detail-item">
              <label>Email</label>
              <p>{farmerInfo.email}</p>
            </div>
            <div className="detail-item">
              <label>County</label>
              <p>{farmerInfo.county}</p>
            </div>
            <div className="detail-item">
              <label>Sub-County</label>
              <p>{farmerInfo.subCounty}</p>
            </div>
            <div className="detail-item">
              <label>Village</label>
              <p>{farmerInfo.village}</p>
            </div>
            <div className="detail-item">
              <label>Land Size</label>
              <p>{farmerInfo.landSize}</p>
            </div>
            <div className="detail-item">
              <label>Registration Date</label>
              <p>{farmerInfo.registrationDate}</p>
            </div>
            <div className="detail-item">
              <label>Verification Status</label>
              <p className="verified-status">{farmerInfo.verificationStatus}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="qr-code-section">
        <h3>Digital Farmer QR Code</h3>
        <div className="qr-code">
          <i className="fas fa-qrcode"></i>
          <p>Scan to verify identity</p>
        </div>
        <button className="download-qr">Download QR Code</button>
      </div>

      <style>{`
        .farmer-identity {
          padding: 20px 0;
        }

        .identity-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
          flex-wrap: wrap;
          gap: 16px;
        }

        .identity-header h2 {
          font-size: 1.8rem;
          font-weight: 800;
          color: #1a2e17;
        }

        .edit-profile-btn {
          background: #2b6e3c;
          color: white;
          border: none;
          padding: 10px 24px;
          border-radius: 40px;
          font-weight: 600;
          cursor: pointer;
        }

        .identity-card {
          background: white;
          border-radius: 28px;
          padding: 32px;
          margin-bottom: 32px;
          display: flex;
          gap: 32px;
          flex-wrap: wrap;
          border: 1px solid #e2efd8;
        }

        .identity-photo i {
          font-size: 8rem;
          color: #2b6e3c;
        }

        .identity-details {
          flex: 1;
        }

        .details-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px;
        }

        .detail-item label {
          display: block;
          font-size: 0.75rem;
          font-weight: 600;
          color: #7c9a6e;
          margin-bottom: 4px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .detail-item p {
          font-size: 1rem;
          font-weight: 500;
          color: #1a2e17;
        }

        .verified-status {
          color: #2b6e3c;
          font-weight: 700;
        }

        .qr-code-section {
          background: white;
          border-radius: 28px;
          padding: 32px;
          text-align: center;
          border: 1px solid #e2efd8;
        }

        .qr-code-section h3 {
          margin-bottom: 20px;
        }

        .qr-code {
          background: #fafef7;
          padding: 40px;
          border-radius: 20px;
          margin-bottom: 20px;
          display: inline-block;
        }

        .qr-code i {
          font-size: 6rem;
          color: #2b6e3c;
        }

        .download-qr {
          background: #f0f7eb;
          border: none;
          padding: 10px 32px;
          border-radius: 40px;
          font-weight: 600;
          color: #2b6e3c;
          cursor: pointer;
        }
      `}</style>
    </div>
  );
};

export default FarmerIdentity;