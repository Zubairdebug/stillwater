export function StillwaterLogo({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="21" stroke="currentColor" strokeOpacity=".22" strokeWidth="1.4" />
      <circle cx="24" cy="24" r="15.5" stroke="currentColor" strokeOpacity=".38" strokeWidth="1.4" />
      <circle cx="24" cy="24" r="10" stroke="currentColor" strokeOpacity=".54" strokeWidth="1.4" />
      <path
        d="M24 8.5c5.3 4.1 8.1 9.4 6.2 14.9-1.5 4.3-4.6 7.4-6.2 8.7-1.6-1.3-4.7-4.4-6.2-8.7C15.9 17.9 18.7 12.6 24 8.5Z"
        fill="currentColor"
      />
      <path d="M24 14.5v14m0-7 4.4-4.4m-4.4 7-3.3-3.3" stroke="var(--bar, var(--canvas))" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}
