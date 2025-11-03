
import React from 'react';

interface IconButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  ariaLabel: string;
  className?: string;
}

const IconButton: React.FC<IconButtonProps> = ({ onClick, children, ariaLabel, className = '' }) => {
  return (
    <button
      onClick={onClick}
      aria-label={ariaLabel}
      className={`p-3 rounded-md bg-zinc-800/50 border border-zinc-700 hover:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-zinc-900 transition-colors duration-200 ${className}`}
    >
      {children}
    </button>
  );
};

export default IconButton;