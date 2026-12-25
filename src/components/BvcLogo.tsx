import React from 'react';

interface BvcLogoProps {
  className?: string;
}

export const BvcLogo: React.FC<BvcLogoProps> = ({ className = 'h-9 w-9' }) => {
  return (
    <svg
      viewBox="0 0 256 256"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="bvcBgGrad" x1="24" y1="20" x2="232" y2="236" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id="bvcRingGrad" x1="16" y1="16" x2="240" y2="240" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#60A5FA" />
        </linearGradient>
      </defs>
      <circle cx="128" cy="128" r="114" fill="url(#bvcBgGrad)" stroke="url(#bvcRingGrad)" strokeWidth="12" />
      <rect x="96" y="52" width="64" height="92" rx="32" fill="#FFFFFF" />
      <path
        d="M72 126C72 156.928 97.072 182 128 182C158.928 182 184 156.928 184 126"
        stroke="#FFFFFF"
        strokeWidth="14"
        strokeLinecap="round"
      />
      <line x1="128" y1="182" x2="128" y2="208" stroke="#FFFFFF" strokeWidth="14" strokeLinecap="round" />
      <line x1="92" y1="208" x2="164" y2="208" stroke="#FFFFFF" strokeWidth="14" strokeLinecap="round" />
    </svg>
  );
};
