import React, { useState, useRef, useEffect } from 'react';

const TopBar = () => {
  const [showLangMenu, setShowLangMenu] = useState(false);
  const langMenuRef = useRef(null);

  const languages = ['English', 'Kiswahili'];

  const handleLanguageChange = (lang) => {
    alert(`🌍 Language switched to ${lang} (demo).`);
    setShowLangMenu(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target)) {
        setShowLangMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="top-bar">
      <div className="menu-trigger">
        <i className="fas fa-globe-africa"></i> Counties DPI
      </div>
      <div className="lang-select" onClick={() => setShowLangMenu(!showLangMenu)} ref={langMenuRef}>
        <i className="fas fa-language"></i> English <i className="fas fa-chevron-down"></i>
        {showLangMenu && (
          <div style={{
            position: 'absolute',
            background: 'white',
            borderRadius: '20px',
            boxShadow: '0 8px 20px rgba(0,0,0,0.1)',
            padding: '8px 0',
            minWidth: '150px',
            zIndex: 2000,
            marginTop: '30px'
          }}>
            {languages.map(lang => (
              <div
                key={lang}
                onClick={() => handleLanguageChange(lang)}
                style={{ padding: '10px 24px', cursor: 'pointer' }}
              >
                {lang}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TopBar;