import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api, tokenStore } from '../../lib/api';
import { useToast } from '../Toast/ToastProvider';

const AuthModal = ({ isOpen, onClose, initialMode, onLoginSuccess, animation }) => {
  const [mode, setMode] = useState(initialMode);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [orgType, setOrgType] = useState('Agri-Tech / Digital Solutions');
  const [orgName, setOrgName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();
  const { notify } = useToast();

  useEffect(() => {
    setMode(initialMode);
    // Reset form when modal opens
    if (isOpen) {
      setLoginEmail('');
      setLoginPassword('');
      setOrgName('');
      setRegEmail('');
      setRegPhone('');
      setRegPassword('');
      setErrors({});
    }
  }, [initialMode, isOpen]);

  if (!isOpen) return null;

  const validateLogin = () => {
    const newErrors = {};
    if (!loginEmail) {
      newErrors.loginEmail = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(loginEmail)) {
      newErrors.loginEmail = 'Email is invalid';
    }
    if (!loginPassword) {
      newErrors.loginPassword = 'Password is required';
    } else if (loginPassword.length < 6) {
      newErrors.loginPassword = 'Password must be at least 6 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateRegister = () => {
    const newErrors = {};
    if (!orgName) {
      newErrors.orgName = 'Organization name is required';
    }
    if (!regEmail) {
      newErrors.regEmail = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(regEmail)) {
      newErrors.regEmail = 'Email is invalid';
    }
    if (!regPhone) {
      newErrors.regPhone = 'Phone number is required';
    } else if (!/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{4,6}$/im.test(regPhone)) {
      newErrors.regPhone = 'Phone number is invalid';
    }
    if (!regPassword) {
      newErrors.regPassword = 'Password is required';
    } else if (regPassword.length < 6) {
      newErrors.regPassword = 'Password must be at least 6 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validateLogin()) return;
    setLoading(true);
    try {
      const tokens = await api('/auth/login/', { method: 'POST', body: JSON.stringify({ username: loginEmail, password: loginPassword }) });
      tokenStore.set(tokens);
      const userData = await api('/auth/me/');
      onLoginSuccess(userData);
      notify(`Welcome back, ${userData.name}.`);
      onClose(); navigate('/farmer/dashboard');
    } catch (error) { notify(error.message, 'error'); } finally { setLoading(false); }
    return;

    // Simulate API call
    setTimeout(() => {
      // Create user data object
      const userData = {
        name: loginEmail.split('@')[0].replace(/[.]/g, ' ').replace(/_/g, ' '),
        email: loginEmail,
        farmerId: `KE-${Math.floor(Math.random() * 10000)}-${Math.floor(Math.random() * 1000)}`,
        phone: '+254 712 345 678',
        loginTime: new Date().toISOString(),
        rememberMe: rememberMe
      };

      notify(`Welcome back, ${loginEmail}.`);
      onLoginSuccess(userData);
      setLoading(false);
      onClose();
      navigate('/farmer/dashboard');
    }, 1000);
  };

  const handleRegister = async () => {
    if (!validateRegister()) return;
    setLoading(true);
    try {
      const result = await api('/auth/register/',
        {
          method: 'POST',
          body: JSON.stringify
            ({
              name: orgName,
              email: regEmail,
              password: regPassword
            })
        });
      tokenStore.set(result);
      onLoginSuccess(result.user);
      notify('Registration successful. Complete your farmer identity to start managing records.');
      onClose(); navigate('/farmer/dashboard');
    } catch (error) { notify(error.message, 'error'); } finally { setLoading(false); }
    return;

    // Simulate API call
    setTimeout(() => {
      const userData = {
        name: orgName,
        email: regEmail,
        farmerId: `KE-${Math.floor(Math.random() * 10000)}-${Math.floor(Math.random() * 1000)}`,
        phone: regPhone,
        organizationType: orgType,
        registrationDate: new Date().toISOString(),
        organizationName: orgName
      };

      notify(`Registration submitted for ${orgName}.`);
      onLoginSuccess(userData);
      setLoading(false);
      onClose();
      navigate('/farmer/dashboard');
    }, 1500);
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget && !loading) {
      onClose();
    }
  };

  const handleKeyPress = (e, action) => {
    if (e.key === 'Enter') {
      action();
    }
  };

  return (
    <div
      className="modal"
      onClick={handleOverlayClick}
      style={{
        animation: animation === 'fade-in' ? 'fadeIn 0.3s ease' :
          animation === 'fade-out' ? 'fadeOut 0.3s ease' : 'none'
      }}
    >
      <div className="modal-content">
        <span className="modal-close" onClick={!loading ? onClose : undefined}>&times;</span>

        {mode === 'login' ? (
          <div id="loginForm">
            <h2>
              <i className="fa-solid fa-arrow-right-to-bracket"></i> &nbsp;&nbsp;
              Login (Farmer - Demo)
            </h2>
            <p style={{ color: "#5e7254", marginBottom: "20px" }}>
              Access KilimoSTACK ecosystem for Farmers, Counties Agri-Techs, Banks, SACCOs, FPOs, Processors & more
            </p>

            <div className="form-group">
              <label>Email *</label>
              <input
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="partner@agritech.co.ke"
                disabled={loading}
                autoFocus
                onKeyPress={(e) => handleKeyPress(e, handleLogin)}
                className={errors.loginEmail ? 'error' : ''}
              />
              {errors.loginEmail && <span className="error-message">{errors.loginEmail}</span>}
            </div>

            <div className="form-group">
              <label>Password *</label>
              <div className="password-input-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••"
                  disabled={loading}
                  onKeyPress={(e) => handleKeyPress(e, handleLogin)}
                  className={errors.loginPassword ? 'error' : ''}
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <i className={`fas fa-eye${showPassword ? '-slash' : ''}`}></i>
                </button>
              </div>
              {errors.loginPassword && <span className="error-message">{errors.loginPassword}</span>}
            </div>

            <div className="form-group checkbox-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  disabled={loading}
                />
                <span>Remember me</span>
              </label>
              <a href="#" className="forgot-password" onClick={(e) => {
                e.preventDefault();
                notify('Password reset is not available yet. Please contact support.', 'info');
              }}>
                Forgot Password?
              </a>
            </div>

            <button
              className="submit-btn"
              onClick={handleLogin}
              disabled={loading}
            >
              {loading ? (
                <><i className="fas fa-spinner fa-spin"></i> Logging in...</>
              ) : (
                <><i className="fas fa-sign-in-alt"></i> Login</>
              )}
            </button>

            <div className="toggle-auth">
              Don't have an account?{' '}
              <a onClick={() => !loading && setMode('register')}>
                Register →
              </a>
            </div>
          </div>
        ) : (
          <div id="registerForm">
            <h2>
              <i className="fa-solid fa-address-card"></i>  &nbsp;&nbsp;
              Registration
            </h2>
            <p style={{ color: "#5e7254", marginBottom: "16px" }}>
              Join KilimoSTACK ecosystem as:
            </p>

            <div className="partner-types">
              <span className="partner-badge">Agri-Tech</span>
              <span className="partner-badge">Bank/Financial</span>
              <span className="partner-badge">SACCO</span>
              <span className="partner-badge">FPO</span>
              <span className="partner-badge">Input Provider</span>
              <span className="partner-badge">Aggregator</span>
              <span className="partner-badge">Marketer</span>
              <span className="partner-badge">Processor</span>
            </div>

            <div className="form-group">
              <label>Organization Type *</label>
              <select
                value={orgType}
                onChange={(e) => setOrgType(e.target.value)}
                disabled={loading}
              >
                <option>Agri-Tech / Digital Solutions</option>
                <option>Bank / Financial Institution</option>
                <option>SACCO / Credit Union</option>
                <option>Farmer Producer Organization (FPO)</option>
                <option>Input Provider (Seeds/Fertilizer)</option>
                <option>Aggregator / Trader</option>
                <option>Marketer / Exporter</option>
                <option>Processor / Manufacturer</option>
              </select>
            </div>

            <div className="form-group">
              <label>Organization Name *</label>
              <input
                type="text"
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                placeholder="e.g., Kilimo Finance Ltd"
                disabled={loading}
                className={errors.orgName ? 'error' : ''}
              />
              {errors.orgName && <span className="error-message">{errors.orgName}</span>}
            </div>

            <div className="form-group">
              <label>Business Email *</label>
              <input
                type="email"
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
                placeholder="contact@organization.com"
                disabled={loading}
                className={errors.regEmail ? 'error' : ''}
              />
              {errors.regEmail && <span className="error-message">{errors.regEmail}</span>}
            </div>

            <div className="form-group">
              <label>Phone Number *</label>
              <input
                type="tel"
                value={regPhone}
                onChange={(e) => setRegPhone(e.target.value)}
                placeholder="+254 XXX XXX"
                disabled={loading}
                className={errors.regPhone ? 'error' : ''}
              />
              {errors.regPhone && <span className="error-message">{errors.regPhone}</span>}
            </div>

            <div className="form-group">
              <label>Password *</label>
              <div className="password-input-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  placeholder="Create strong password"
                  disabled={loading}
                  className={errors.regPassword ? 'error' : ''}
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <i className={`fas fa-eye${showPassword ? '-slash' : ''}`}></i>
                </button>
              </div>
              {errors.regPassword && <span className="error-message">{errors.regPassword}</span>}
              <small className="password-hint">
                Password must be at least 6 characters
              </small>
            </div>

            <div className="form-group checkbox-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  defaultChecked
                  disabled={loading}
                />
                <span>I agree to the <a href="#" onClick={(e) => e.preventDefault()}>Terms of Service</a> and <a href="#" onClick={(e) => e.preventDefault()}>Privacy Policy</a></span>
              </label>
            </div>

            <button
              className="submit-btn"
              onClick={handleRegister}
              disabled={loading}
            >
              {loading ? (
                <><i className="fas fa-spinner fa-spin"></i> Registering...</>
              ) : (
                <><i className="fas fa-check-circle"></i> Register & Verify</>
              )}
            </button>

            <div className="toggle-auth">
              Already registered?{' '}
              <a onClick={() => !loading && setMode('login')}>
                Login to your account →
              </a>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes fadeOut {
          from {
            opacity: 1;
          }
          to {
            opacity: 0;
          }
        }
        
        .submit-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        
        .fa-spin {
          animation: fa-spin 2s infinite linear;
        }
        
        @keyframes fa-spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
        
        .password-input-wrapper {
          position: relative;
        }
        
        .password-input-wrapper input {
          width: 100%;
          padding-right: 45px;
        }
        
        .toggle-password {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          cursor: pointer;
          color: #7c9a6e;
          font-size: 1rem;
          padding: 6px;
        }
        
        .toggle-password:hover {
          color: #2b6e3c;
        }
        
        .form-group input.error,
        .form-group select.error {
          border-color: #d9534f;
          background: #fff5f5;
        }
        
        .error-message {
          color: #d9534f;
          font-size: 0.7rem;
          margin-top: 4px;
          display: block;
        }
        
        .password-hint {
          display: block;
          color: #7c9a6e;
          font-size: 0.7rem;
          margin-top: 4px;
        }
        
        .checkbox-group {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
        }
        
        .checkbox-label {
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          font-size: 0.85rem;
          color: #5e7254;
        }
        
        .checkbox-label input {
          width: auto;
          cursor: pointer;
        }
        
        .forgot-password {
          color: #2b6e3c;
          text-decoration: none;
          font-size: 0.85rem;
          font-weight: 500;
        }
        
        .forgot-password:hover {
          text-decoration: underline;
        }
        
        .partner-types {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin: 16px 0 20px;
        }
        
        .partner-badge {
          background: #eef5e9;
          padding: 6px 14px;
          border-radius: 40px;
          font-size: 0.75rem;
          font-weight: 500;
          color: #2b6e3c;
          transition: all 0.2s;
        }
        
        .partner-badge:hover {
          background: #2b6e3c;
          color: white;
          transform: translateY(-2px);
        }
        
        .toggle-auth a {
          cursor: pointer;
          font-weight: 600;
        }
        
        .toggle-auth a:hover {
          text-decoration: underline;
        }
        
        @media (max-width: 768px) {
          .checkbox-group {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>
    </div>
  );
};

export default AuthModal;
