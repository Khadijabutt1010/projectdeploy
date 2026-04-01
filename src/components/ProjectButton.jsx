import React from 'react';

const ProjectButton = ({ url, label }) => {
  const handleClick = () => {
    window.open(url, "_blank");
  };

  return (
    <button 
      onClick={handleClick}
      style={{
        margin: '10px',
        padding: '12px 24px',
        fontSize: '16px',
        backgroundColor: '#61dafb',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontWeight: 'bold'
      }}
    >
      {label}
    </button>
  );
};

export default ProjectButton;