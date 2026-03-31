import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const FarmerNavbar = ({ activeTab, onTabChange, userData }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'fas fa-tachometer-alt', path: '/farmer/dashboard' },
    { id: 'identity', label: 'My Identity', icon: 'fas fa-id-card', path: '/farmer/identity' },
    { id: 'consent', label: 'Consent Manager', icon: 'fas fa-lock', path: '/farmer/consent' },
    { id: 'analytics', label: 'Analytics', icon: 'fas fa-chart-line', path: '/farmer/analytics' },
    { id: 'support', label: 'Support', icon: 'fas fa-headset', path: '/farmer/support' }
  ];

  const handleNavigation = (path) => {
    navigate(path);
    setIsMobileMenuOpen(false);
  };

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      localStorage.removeItem('kilimoStackSession');
      navigate('/');
    }
  };

  // Determine active tab based on current path
  const getActiveTab = () => {
    const currentPath = location.pathname;
    const activeItem = navItems.find(item => currentPath.includes(item.id));
    return activeItem ? activeItem.id : 'dashboard';
  };

  const currentActiveTab = getActiveTab();

  return (
    <>
      {/* Mobile menu button */}
      <div className="farmer-nav-mobile-toggle">
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          <i className="fas fa-bars"></i> Menu
        </button>
      </div>

      <div className={`farmer-navbar ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
        <div className="farmer-nav-links">
          {navItems.map(item => (
            <button
              key={item.id}
              className={`farmer-nav-link ${currentActiveTab === item.id ? 'active' : ''}`}
              onClick={() => handleNavigation(item.path)}
            >
              <i className={item.icon}></i>
              <span>{item.label}</span>
            </button>
          ))}
        </div>
        <div className="farmer-nav-user">
          <div className="user-avatar">
            <i className="fas fa-user-circle"></i>
          </div>
          <div className="user-info">
            <span className="user-name">{userData?.name || 'John Mwangi'}</span>
            <span className="user-id">{userData?.farmerId || 'FID: KE-001-2345'}</span>
          </div>
          <button className="logout-btn" onClick={handleLogout} title="Logout">
            <i className="fas fa-sign-out-alt"></i>
          </button>
        </div>
      </div>

      <style>{`
        .farmer-navbar {
          background: white;
          border-radius: 24px;
          padding: 12px 24px;
          margin: 20px 0;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 20px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.05);
          border: 1px solid #e2efd8;
          animation: slideDown 0.3s ease;
        }

        .farmer-nav-mobile-toggle {
          display: none;
          margin: 12px 0;
        }

        .farmer-nav-mobile-toggle button {
          width: 100%;
          padding: 12px;
          background: white;
          border: 1px solid #e2efd8;
          border-radius: 40px;
          font-weight: 600;
          cursor: pointer;
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .farmer-nav-links {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }

        .farmer-nav-link {
          padding: 10px 20px;
          border-radius: 40px;
          background: transparent;
          border: none;
          font-family: 'Inter', sans-serif;
          font-weight: 600;
          color: #5e7254;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.95rem;
        }

        .farmer-nav-link i {
          font-size: 1.1rem;
        }

        .farmer-nav-link:hover {
          background: #f0f7eb;
          color: #2b6e3c;
          transform: translateY(-2px);
        }

        .farmer-nav-link.active {
          background: #2b6e3c;
          color: white;
          box-shadow: 0 4px 12px rgba(43,110,60,0.2);
        }

        .farmer-nav-user {
          display: flex;
          align-items: center;
          gap: 12px;
          background: #fafef7;
          padding: 6px 16px 6px 12px;
          border-radius: 60px;
          transition: all 0.2s;
        }

        .farmer-nav-user:hover {
          background: #f0f7eb;
        }

        .user-avatar i {
          font-size: 2rem;
          color: #2b6e3c;
        }

        .user-info {
          display: flex;
          flex-direction: column;
        }

        .user-name {
          font-weight: 700;
          color: #1a2e17;
          font-size: 0.9rem;
        }

        .user-id {
          font-size: 0.7rem;
          color: #7c9a6e;
        }

        .logout-btn {
          background: transparent;
          border: none;
          color: #d9534f;
          cursor: pointer;
          font-size: 1.2rem;
          padding: 6px;
          border-radius: 50%;
          transition: all 0.2s;
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .logout-btn:hover {
          background: #fee;
          transform: scale(1.05);
        }

        @media (max-width: 768px) {
          .farmer-nav-mobile-toggle {
            display: block;
          }
          
          .farmer-navbar {
            display: ${isMobileMenuOpen ? 'flex' : 'none'};
            flex-direction: column;
            align-items: stretch;
          }
          
          .farmer-nav-links {
            flex-direction: column;
          }
          
          .farmer-nav-link {
            justify-content: center;
          }
          
          .farmer-nav-user {
            justify-content: center;
          }
        }
      `}</style>
    </>
  );
};

export default FarmerNavbar;