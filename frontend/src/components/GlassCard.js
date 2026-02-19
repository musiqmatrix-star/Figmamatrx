import React from 'react';

export const GlassCard = ({ children, className = '', hover = true, ...props }) => {
  return (
    <div
      className={`glass-card rounded-2xl p-6 ${
        hover ? 'nft-card' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};