import React from 'react';

const DropdownMenu = ({ items }) => {
  const handleClick = (item) => {
    alert(`🔍 Navigating to: ${item}`);
  };

  return (
    <div className="dropdown-menu" onMouseLeave={(e) => {
      // Prevent immediate closing when moving within the menu
      e.stopPropagation();
    }}>
      {items.map((item, idx) => (
        <a key={idx} onClick={() => handleClick(item)}>{item}</a>
      ))}
    </div>
  );
};

export default DropdownMenu;