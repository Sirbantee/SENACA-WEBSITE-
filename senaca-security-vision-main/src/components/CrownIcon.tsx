const CrownIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <path
      d="M2 18L4 8L8 12L12 4L16 12L20 8L22 18H2Z"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <circle cx="4" cy="7" r="1.2" fill="currentColor" />
    <circle cx="12" cy="3" r="1.2" fill="currentColor" />
    <circle cx="20" cy="7" r="1.2" fill="currentColor" />
  </svg>
);

export default CrownIcon;
