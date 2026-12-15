export default function Logo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="logo-bg" x1="8" y1="4" x2="56" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#059669" />
          <stop offset="100%" stopColor="#0D9488" />
        </linearGradient>
        <linearGradient id="logo-accent" x1="34" y1="34" x2="50" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#logo-bg)" />
      <rect x="13" y="13" width="16" height="16" rx="4.5" fill="white" fillOpacity="0.95" />
      <path d="M21 16.5V25.5M16.5 21H25.5" stroke="#059669" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="35" y="13" width="16" height="16" rx="4.5" fill="white" fillOpacity="0.22" />
      <path d="M38.5 21H47.5" stroke="white" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="13" y="35" width="16" height="16" rx="4.5" fill="white" fillOpacity="0.22" />
      <path d="M17.5 39.5L24.5 46.5M24.5 39.5L17.5 46.5" stroke="white" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="35" y="35" width="16" height="16" rx="4.5" fill="url(#logo-accent)" />
      <path d="M39 41H47M39 45.2H47" stroke="white" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}
