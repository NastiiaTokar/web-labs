import React from 'react';
import '../App.css'; 

const PrimaryButton = ({ children, onClick, type = 'button', className = '', ...props }) => {
  return (
    <button 
      type={type} 
      className={`primary ${className}`} 
      onClick={onClick} 
      {...props}
    >
      {children}
    </button>
  );
};

export default PrimaryButton;
