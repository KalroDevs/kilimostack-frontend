import React from 'react';
import { useNavigate } from 'react-router-dom';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="not-found">
      <div className="not-found-content">
        <i className="fas fa-map-signs"></i>
        <h1>404</h1>
        <h2>Page Not Found</h2>
        <p>The page you're looking for doesn't exist or has been moved.</p>
        <button onClick={() => navigate('/')} className="btn-primary">
          <i className="fas fa-home"></i> Go Home
        </button>
      </div>

      <style>{`
        .not-found {
          min-height: 60vh;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 40px 20px;
        }

        .not-found-content i {
          font-size: 4rem;
          color: #2b6e3c;
          margin-bottom: 20px;
        }

        .not-found-content h1 {
          font-size: 6rem;
          font-weight: 800;
          color: #2b6e3c;
          margin-bottom: 10px;
        }

        .not-found-content h2 {
          font-size: 1.8rem;
          color: #1a2e17;
          margin-bottom: 16px;
        }

        .not-found-content p {
          color: #5e7254;
          margin-bottom: 24px;
        }

        .btn-primary {
          background: #2b6e3c;
          color: white;
          border: none;
          padding: 12px 32px;
          border-radius: 40px;
          font-weight: 600;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          transition: all 0.2s;
        }

        .btn-primary:hover {
          background: #1f5628;
          transform: translateY(-2px);
        }
      `}</style>
    </div>
  );
};

export default NotFound;