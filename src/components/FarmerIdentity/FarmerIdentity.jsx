import React, { useEffect, useState } from 'react';
import { api } from '../../lib/api';
import { useToast } from '../Toast/ToastProvider';

const FarmerIdentity = () => {

  const { notify } = useToast();

  const empty = {
    full_name: '',
    email: '',
    land_size: '',
    farmer_id: '',
    county: '', registration_date: '',
    national_id: '', sub_county: '',
    verification_status: 'pending',
    phone_number: '',
    village: ''
  };

  const [form, setForm] = useState(empty);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api('/farmer/profile/').then(setForm).catch((error) => {
      if (!error.message.includes('Create your farmer identity'))
        notify(error.message, 'error');
    }).finally(() => setLoading(false));
  },
    [notify]);

  const set = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));

  const save = async (event) => {
    event.preventDefault();
    if (!form.full_name || !form.email || !form.farmer_id || !form.national_id || !form.county || !form.registration_date || !form.phone_number || !form.village)
      return notify('Please complete all required fields.', 'error'); setSaving(true);
    try {
      const result = await api('/farmer/profile/',
        { method: 'POST', body: JSON.stringify(form) });
      setForm(result); notify('Farmer identity saved successfully.');
    }
    catch
    (error) { notify(error.message, 'error'); } finally { setSaving(false); }
  };

  return (
    <div className="farmer-identity">
      <div className="identity-header">
        <h2><i className="fas fa-id-card"></i> My Digital Identity</h2>
        <button className="edit-profile-btn" form="identity-form" type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save'}</button>
      </div>

      {loading ? <p>Loading farmer identity…</p> : <form id="identity-form" className="identity-card" onSubmit={save}>
        <div className="identity-photo">
          <i className="fas fa-user-circle"></i>
        </div>
        <div className="identity-details">
          <div className="details-grid">{[['full_name', 'Full Name', 'text'],
          ['email', 'Email', 'email'],
          ['land_size', 'Land Size (acres)', 'number'],
          ['farmer_id', 'Farmer ID', 'text'],
          ['county', 'County', 'text'],
          ['registration_date', 'Registration Date', 'date'],
          ['national_id', 'National ID', 'text'],
          ['sub_county', 'Sub County', 'text'],
          ['phone_number', 'Phone Number', 'tel'],
          ['village', 'Village', 'text']].map(([name, label, type]) =>

            <div className="detail-item" key={name}><label>{label}</label>
              <input name={name} type={type} min={name === 'land_size' ? '0.01' : undefined}
                step={name === 'land_size' ? '0.01' : undefined} value={form[name] ?? ''} onChange={set} required /></div>)}
            <div className="detail-item">
              <label>Verification Status</label>
              <p className="verified-status">{form.verification_status}</p>
            </div>
          </div>
        </div>
      </form>}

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
        .detail-item input { width:100%; box-sizing:border-box; border:1px solid #d4e4ca; border-radius:10px; padding:10px; font:inherit; color:#1a2e17; }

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
