// components/TopBar.jsx
import React, { useState, useEffect, useRef } from 'react';

const TopBar = () => {
  const [showLangMenu, setShowLangMenu] = useState(false);
  const langBtnRef = useRef(null);
  const langMenuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target) && 
          langBtnRef.current && !langBtnRef.current.contains(event.target)) {
        setShowLangMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLanguageSelect = (lang) => {
    alert(`🌍 Language switched to ${lang} (demo).`);
    setShowLangMenu(false);
  };

  return (
    <div className="container">
      <div className="top-bar">
        <div className="menu-trigger">
          <i className="fas fa-globe-africa"></i> Counties DPI
        </div>
        <div 
          className="lang-select" 
          ref={langBtnRef}
          onClick={() => setShowLangMenu(!showLangMenu)}
        >
          <i className="fas fa-language"></i> English <i className="fas fa-chevron-down"></i>
        </div>
      </div>
      {showLangMenu && (
        <div 
          ref={langMenuRef}
          style={{
            position: 'absolute',
            background: 'white',
            borderRadius: '20px',
            boxShadow: '0 8px 20px rgba(0,0,0,0.1)',
            padding: '8px 0',
            minWidth: '150px',
            zIndex: 2000,
            right: '32px',
            marginTop: '40px'
          }}
        >
          {['English', 'Kiswahili'].map(lang => (
            <div 
              key={lang}
              onClick={() => handleLanguageSelect(lang)}
              style={{ padding: '10px 24px', cursor: 'pointer' }}
            >
              {lang}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TopBar;