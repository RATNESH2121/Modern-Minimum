import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, className = '', hoverEffect = false }) => {
  const hoverClasses = hoverEffect 
    ? "hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-500/10 transition-all duration-300" 
    : "";

  return (
    <div className={`bg-white rounded-3xl border border-slate-100 p-6 shadow-sm ${hoverClasses} ${className}`}>
      {children}
    </div>
  );
};