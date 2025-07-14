import React from 'react';

interface StapplelinkLogoProps {
  width?: number;
  height?: number;
  className?: string;
}

const StapplelinkLogo: React.FC<StapplelinkLogoProps> = ({ 
  width = 140, 
  height = 42, 
  className = '' 
}) => {
  return (
    <svg 
      width={width} 
      height={height} 
      viewBox="0 0 140 42" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Define gradient */}
      <defs>
        <linearGradient id="blueGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{stopColor:"#4A90E2", stopOpacity:1}} />
          <stop offset="100%" style={{stopColor:"#357ABD", stopOpacity:1}} />
        </linearGradient>
      </defs>
      
      {/* Main text "staplelink" */}
      <text 
        x="0" 
        y="20" 
        fontFamily="Arial, sans-serif" 
        fontSize="22" 
        fontWeight="normal" 
        fill="url(#blueGradient)" 
        fontStyle="italic"
      >
        staplelink
      </text>
      
      {/* Checkmark circle icon */}
      <circle 
        cx="119" 
        cy="12" 
        r="8" 
        fill="url(#blueGradient)" 
        stroke="#357ABD" 
        strokeWidth="1"
      />
      
      {/* White checkmark inside circle */}
      <path 
        d="M 116 12 L 118 14 L 122 10" 
        stroke="white" 
        strokeWidth="1.8" 
        fill="none" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      
      {/* "Solutions" text below */}
      <text 
        x="12" 
        y="35" 
        fontFamily="Arial, sans-serif" 
        fontSize="16" 
        fontWeight="normal" 
        fill="url(#blueGradient)" 
        fontStyle="italic"
      >
        Solutions
      </text>
    </svg>
  );
};

export default StapplelinkLogo;