import React from 'react';

const SIZES = {
  sm: 'w-10 h-10',
  md: 'w-12 h-12',
  lg: 'w-16 h-16',
};

const BrandLogo = ({ size = 'md', className = '' }) => {
  const sizeClass = SIZES[size] || SIZES.md;

  return (
    <div
      className={`${sizeClass} relative flex items-center justify-center rounded-full bg-[#09090b] border-2 border-[#ff007f] shadow-neon flex-shrink-0 overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 100 100"
        fill="none"
        className="w-full h-full p-1.5"
        aria-hidden="true"
      >
        {/* Corona superior neón */}
        <path
          d="M28 33L36 18L50 28L64 18L72 33H28Z"
          stroke="#ff007f"
          strokeWidth="3.5"
          strokeLinejoin="round"
          fill="#ff007f"
          fillOpacity="0.22"
        />
        {/* Texto estilizado "M" + burger stack */}
        <text
          x="50"
          y="57"
          textAnchor="middle"
          fill="#ffffff"
          fontFamily="'Permanent Marker', cursive, sans-serif"
          fontSize="24"
          fontWeight="700"
        >
          MH
        </text>
        {/* Burger icon simplificado */}
        <path
          d="M30 70C30 65 38 62 50 62C62 62 70 65 70 70H30Z"
          fill="#fbbf24"
        />
        <rect x="28" y="72.5" width="44" height="5" rx="2.5" fill="#ff007f" />
        <path
          d="M32 80H68C68 84 61 87 50 87C39 87 32 84 32 80Z"
          fill="#fbbf24"
        />
      </svg>
    </div>
  );
};

export default BrandLogo;
