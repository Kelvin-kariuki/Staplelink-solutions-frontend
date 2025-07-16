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
      {/* Define gradients */}
      <defs>
        <linearGradient id="blueGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style={{stopColor:"#4A90E2", stopOpacity:1}} />
          <stop offset="100%" style={{stopColor:"#4A90E2", stopOpacity:1}} />
        </linearGradient>
        
        <linearGradient id="checkGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{stopColor:"#4A90E2", stopOpacity:1}} />
          <stop offset="100%" style={{stopColor:"#4A90E2", stopOpacity:1}} />
        </linearGradient>
      </defs>
      
      {/* Main text "staplelink" */}
      <text 
        x="0" 
        y="20" 
        fontFamily="Inter, 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" 
        fontSize="22" 
        fontWeight="500" 
        fill="url(#blueGradient)" 
        fontStyle="italic"
        letterSpacing="-0.5px"
      >
        staplelink
      </text>
      
      {/* Checkmark circle icon - positioned closer to text */}
      <circle 
        cx="110" 
        cy="14" 
        r="8" 
        fill="url(#checkGradient)" 
        stroke="none"
      />
      
      {/* White checkmark inside circle - extends beyond circle like original */}
      <path 
       d="M 106 14 L 109 17 L 114 11"  
        stroke="white" 
        strokeWidth="2" 
        fill="none" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      
      {/* "Solutions" text below - better positioned */}
      <text 
        x="35" 
        y="36" 
        fontFamily="Inter, 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" 
        fontSize="16" 
        fontWeight="500" 
        fill="url(#blueGradient)" 
        fontStyle="italic"
        letterSpacing="0.3px"
      >
        Solutions
      </text>
    </svg>
  );
};

export default StapplelinkLogo;