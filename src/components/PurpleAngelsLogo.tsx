import React from 'react';

interface PurpleAngelsLogoProps {
  className?: string;
  size?: number;
  showHalo?: boolean;
}

export const PurpleAngelsLogo: React.FC<PurpleAngelsLogoProps> = ({
  className = 'h-8 w-8',
  size,
  showHalo = true,
}) => {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={size ? { width: size, height: size } : undefined}
      aria-label="Purple Angels Tech Logo"
    >
      <defs>
        {/* Gradient for left angel wing */}
        <linearGradient id="pa-left-wing" x1="4" y1="4" x2="18" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E9D5FF" />
          <stop offset="35%" stopColor="#C084FC" />
          <stop offset="70%" stopColor="#9333EA" />
          <stop offset="100%" stopColor="#4F46E5" />
        </linearGradient>

        {/* Gradient for right angel wing */}
        <linearGradient id="pa-right-wing" x1="32" y1="4" x2="18" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E9D5FF" />
          <stop offset="35%" stopColor="#C084FC" />
          <stop offset="70%" stopColor="#9333EA" />
          <stop offset="100%" stopColor="#4F46E5" />
        </linearGradient>

        {/* Glowing Halo Gradient */}
        <linearGradient id="pa-halo-glow" x1="11" y1="3" x2="25" y2="8" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#DDD6FE" />
          <stop offset="50%" stopColor="#A855F7" />
          <stop offset="100%" stopColor="#6366F1" />
        </linearGradient>

        {/* Center Nucleus Tech Gradient */}
        <linearGradient id="pa-core-gradient" x1="18" y1="11" x2="18" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor="#D8B4FE" />
          <stop offset="100%" stopColor="#9333EA" />
        </linearGradient>

        {/* Ambient Drop Filter */}
        <filter id="pa-glow-filter" x="0" y="0" width="36" height="36" filterUnits="userSpaceOnUse">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Floating Celestial Angel Halo */}
      {showHalo && (
        <g opacity="0.95">
          <ellipse
            cx="18"
            cy="5"
            rx="6.5"
            ry="2.2"
            stroke="url(#pa-halo-glow)"
            strokeWidth="1.6"
            strokeLinecap="round"
            fill="none"
          />
          {/* Top Halo Light Pulse */}
          <circle cx="18" cy="2.8" r="1" fill="#FFFFFF" opacity="0.9" />
        </g>
      )}

      {/* Left Angel Wing - 3 Layered Aerodynamic Feathers */}
      <g>
        {/* Upper Major Feather */}
        <path
          d="M17 12 C13 7, 7 5, 4 6.5 C3.2 8, 4.5 11, 7.5 13 C11 15.2, 14.5 16, 17 16 Z"
          fill="url(#pa-left-wing)"
          opacity="0.95"
        />
        {/* Mid Primary Feather */}
        <path
          d="M16 16 C12 12, 6 12, 4.2 14.2 C4 16, 6 18.5, 9 20 C12 21.5, 14.5 21, 16 20 Z"
          fill="url(#pa-left-wing)"
          opacity="0.85"
        />
        {/* Lower Secondary Feather */}
        <path
          d="M16 20 C13 18, 8 18.5, 6.5 20.5 C6.2 22, 8.5 24, 11 25 C13.5 26, 15.2 24.5, 16 23 Z"
          fill="url(#pa-left-wing)"
          opacity="0.75"
        />
      </g>

      {/* Right Angel Wing - 3 Layered Aerodynamic Feathers (Symmetric) */}
      <g>
        {/* Upper Major Feather */}
        <path
          d="M19 12 C23 7, 29 5, 32 6.5 C32.8 8, 31.5 11, 28.5 13 C25 15.2, 21.5 16, 19 16 Z"
          fill="url(#pa-right-wing)"
          opacity="0.95"
        />
        {/* Mid Primary Feather */}
        <path
          d="M20 16 C24 12, 30 12, 31.8 14.2 C32 16, 30 18.5, 27 20 C24 21.5, 21.5 21, 20 20 Z"
          fill="url(#pa-right-wing)"
          opacity="0.85"
        />
        {/* Lower Secondary Feather */}
        <path
          d="M20 20 C23 18, 28 18.5, 29.5 20.5 C29.8 22, 27.5 24, 25 25 C22.5 26, 20.8 24.5, 20 23 Z"
          fill="url(#pa-right-wing)"
          opacity="0.75"
        />
      </g>

      {/* Center Tech Core: Guardian Angel Sentinel Core */}
      <g>
        {/* Central Luminous Faceted Diamond */}
        <path
          d="M18 9.5 L20.8 17 L23.5 18 L20.8 19 L18 26.5 L15.2 19 L12.5 18 L15.2 17 Z"
          fill="url(#pa-core-gradient)"
        />
        {/* Core Heart Spark */}
        <circle cx="18" cy="18" r="1.8" fill="#FFFFFF" />
        {/* Vertical Light Axis */}
        <line x1="18" y1="12" x2="18" y2="24" stroke="#FFFFFF" strokeWidth="0.8" opacity="0.6" />
      </g>
    </svg>
  );
};
