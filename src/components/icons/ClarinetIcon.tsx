interface ClarinetIconProps {
  className?: string;
}

export function ClarinetIcon({ className }: ClarinetIconProps) {
  return (
    <svg 
      viewBox="0 0 48 48" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Bell */}
      <path 
        d="M35 8C38 8 40 10 40 13V19C40 22 38 24 35 24H31" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round"
      />
      {/* Body */}
      <path 
        d="M31 24V38C31 41 28 43 24 43H20C16 43 13 41 13 38V24" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round"
      />
      {/* Barrel */}
      <path 
        d="M31 24H35C38 24 40 21 40 19V13C40 10 38 8 35 8" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round"
      />
      {/* Keys - upper */}
      <circle cx="22" cy="28" r="2" fill="currentColor" />
      <circle cx="26" cy="32" r="2" fill="currentColor" />
      <circle cx="22" cy="36" r="2" fill="currentColor" />
      {/* Keys - lower */}
      <circle cx="18" cy="28" r="2" fill="currentColor" />
      <circle cx="14" cy="32" r="2" fill="currentColor" />
      <circle cx="18" cy="36" r="2" fill="currentColor" />
      {/* Mouthpiece */}
      <path 
        d="M40 13V10C40 7 38 5 35 5C32 5 30 7 30 10" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round"
      />
      {/* Thumb hole */}
      <circle cx="24" cy="40" r="2" fill="currentColor" opacity="0.6" />
    </svg>
  );
}