
import React from 'react';

interface HexagonIconProps {
  className?: string;
}

const HexagonIcon: React.FC<HexagonIconProps> = ({ className }) => {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="currentColor" 
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M21 16.5C21 16.88 20.79 17.21 20.47 17.38L13.47 21.38C12.55 21.9 11.45 21.9 10.53 21.38L3.53 17.38C3.21 17.21 3 16.88 3 16.5V7.5C3 7.12 3.21 6.79 3.53 6.62L10.53 2.62C11.45 2.1 12.55 2.1 13.47 2.62L20.47 6.62C20.79 6.79 21 7.12 21 7.5V16.5Z" />
    </svg>
  );
};

export default HexagonIcon;
