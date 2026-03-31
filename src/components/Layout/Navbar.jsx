import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import MegaMenu from '../Dropdowns/MegaMenu';
import DropdownMenu from '../Dropdowns/DropdownMenu';

const Navbar = ({ onLoginClick, onRegisterClick, onLogout, isLoggedIn, userData }) => {
  const [activeMegaMenu, setActiveMegaMenu] = useState(false);
  const [activeDropdown1, setActiveDropdown1] = useState(false);
  const [activeDropdown2, setActiveDropdown2] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const userMenuRef = useRef(null);
  const navigate = useNavigate();

  // Close user menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogoutClick = () => {
    setShowUserMenu(false);
    if (window.confirm('Are you sure you want to logout?')) {
      onLogout();
      navigate('/');
    }
  };

  const handleLogoClick = () => {
    if (isLoggedIn) {
      navigate('/farmer/dashboard');
    } else {
      navigate('/');
    }
  };

  return (
    <div className="navbar">
      <div className="logo-area" onClick={handleLogoClick} style={{ cursor: 'pointer' }}>
        <div className="logo-icon">          
          <img src='/img/gok-logo-flag.png' />
        </div>
        <div className="logo-text">
          <h1>KilimoSTACK</h1>
          <span>Agricultural Digital Public Infrastructure</span>
        </div>
      </div>
      
      <div className="nav-links">
        {!isLoggedIn && (
          <>
            <div className="nav-item" onMouseEnter={() => setActiveMegaMenu(true)} onMouseLeave={() => setActiveMegaMenu(false)}>
              <button className="nav-link">
                <i className="fas fa-home"></i> Home <i className="fas fa-chevron-down"></i>
              </button>
              {activeMegaMenu && <MegaMenu />}
            </div>
            
            <div className="nav-item" onMouseEnter={() => setActiveDropdown1(true)} onMouseLeave={() => setActiveDropdown1(false)}>
              <button className="nav-link">
                <i className="fas fa-id-card"></i> Farmer Registry <i className="fas fa-chevron-down"></i>
              </button>
              {activeDropdown1 && (
                <DropdownMenu items={['Register Farmer ID', 'Update Land Records', 'Verify Identity']} />
              )}
            </div>
            
            <div className="nav-item" onMouseEnter={() => setActiveDropdown2(true)} onMouseLeave={() => setActiveDropdown2(false)}>
              <button className="nav-link">
                <i className="fas fa-exchange-alt"></i> DPI Services <i className="fas fa-chevron-down"></i>
              </button>
              {activeDropdown2 && (
                <DropdownMenu items={['Data Exchange', 'Payment Rails', 'Developer APIs']} />
              )}
            </div>
          </>
        )}
        
        <div className="partner-auth-buttons">
          {!isLoggedIn ? (
            <>
              <button className="btn-login" onClick={() => onLoginClick()}>
                <i className="fas fa-sign-in-alt"></i> Login
              </button>
              <button className="btn-register" onClick={() => onRegisterClick()}>
                <i className="fas fa-user-plus"></i> Register
              </button>
            </>
          ) : (
            <div className="user-menu-container" ref={userMenuRef}>
              <button 
                className="btn-login" 
                onClick={() => setShowUserMenu(!showUserMenu)}
                style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                <i className="fas fa-user-circle"></i>
                <span>{userData?.name?.split(' ')[0] || 'Farmer'}</span>
                <i className={`fas fa-chevron-${showUserMenu ? 'up' : 'down'}`}></i>
              </button>
              
              {showUserMenu && (
                <div className="user-dropdown">
                  <div className="user-dropdown-header">
                    <div className="user-dropdown-name">{userData?.name || 'John Mwangi'}</div>
                    <div className="user-dropdown-email">{userData?.email || 'john@example.com'}</div>
                    <div className="user-dropdown-id">{userData?.farmerId || 'KE-001-2345-6789'}</div>
                  </div>
                  <div className="user-dropdown-divider"></div>
                  <button 
                    onClick={() => navigate('/farmer/dashboard')}
                    className="user-dropdown-item"
                  >
                    <i className="fas fa-tachometer-alt"></i> Dashboard
                  </button>
                  <button 
                    onClick={() => navigate('/farmer/identity')}
                    className="user-dropdown-item"
                  >
                    <i className="fas fa-id-card"></i> My Profile
                  </button>
                  <div className="user-dropdown-divider"></div>
                  <button 
                    onClick={handleLogoutClick}
                    className="user-dropdown-logout"
                  >
                    <i className="fas fa-sign-out-alt"></i> Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <style>{`
        .logo-area {
          transition: transform 0.2s ease;
        }
        
        .logo-area:hover {
          transform: scale(1.02);
        }
        
        .user-menu-container {
          position: relative;
        }
        
        .user-dropdown {
          position: absolute;
          top: 100%;
          right: 0;
          margin-top: 8px;
          background: white;
          border-radius: 20px;
          box-shadow: 0 8px 20px rgba(0,0,0,0.15);
          min-width: 260px;
          z-index: 1000;
          overflow: hidden;
          animation: slideDown 0.2s ease;
        }
        
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .user-dropdown-header {
          padding: 16px;
          background: #fafef7;
        }
        
        .user-dropdown-name {
          font-weight: 700;
          color: #1a2e17;
          margin-bottom: 4px;
        }
        
        .user-dropdown-email {
          font-size: 0.75rem;
          color: #7c9a6e;
          margin-bottom: 2px;
        }
        
        .user-dropdown-id {
          font-size: 0.7rem;
          color: #2b6e3c;
          font-family: monospace;
        }
        
        .user-dropdown-divider {
          height: 1px;
          background: #eef5e9;
          margin: 0;
        }
        
        .user-dropdown-item {
          width: 100%;
          padding: 10px 16px;
          background: none;
          border: none;
          text-align: left;
          cursor: pointer;
          color: #5e7254;
          display: flex;
          align-items: center;
          gap: 10px;
          transition: all 0.2s;
          font-family: 'Inter', sans-serif;
        }
        
        .user-dropdown-item:hover {
          background: #f0f7eb;
          color: #2b6e3c;
        }
        
        .user-dropdown-logout {
          width: 100%;
          padding: 10px 16px;
          background: none;
          border: none;
          text-align: left;
          cursor: pointer;
          color: #d9534f;
          display: flex;
          align-items: center;
          gap: 10px;
          font-weight: 600;
          transition: all 0.2s;
          font-family: 'Inter', sans-serif;
        }
        
        .user-dropdown-logout:hover {
          background: #fff5f5;
        }
      `}</style>
    </div>
  );
};

export default Navbar;