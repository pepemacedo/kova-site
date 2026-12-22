/** Monograma K da Kova. */
export default function Monograma({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={className}>
      <circle cx="32" cy="32" r="32" fill="#14181D" />
      <rect x="20" y="16" width="7" height="32" fill="#F6F4EF" />
      <path d="M45 16 31 32l14 16" fill="none" stroke="#9DB8A6" strokeWidth="7" />
    </svg>
  );
}
