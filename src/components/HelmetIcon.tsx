export function HelmetIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2C7 2 3 6 3 11v3c0 1 .5 2 1.5 2.5L6 17.5V20h12v-2.5l1.5-1c1-.5 1.5-1.5 1.5-2.5v-3c0-5-4-9-9-9z" />
      <path d="M3 14h18" />
      <path d="M7 17.5V20" />
      <path d="M17 17.5V20" />
      <path d="M8 10h8" />
    </svg>
  );
}
