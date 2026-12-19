/* Logo ke upar lagne wali chhoti Santa topi */
export default function SantaHat({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 54" aria-hidden="true" className={className}>
      <path d="M8 42C13 20 28 5 45 8c9 2 13 10 13 18-4-6-9-8-13-6 3 6 3 14 1 22z" fill="#d61f2c" />
      <path d="M45 8c9 2 13 10 13 18-4-6-9-8-13-6-2-4-5-7-9-9 3-2 6-3 9-3z" fill="#9f1020" opacity=".35" />
      <rect x="2" y="38" width="50" height="13" rx="6.5" fill="#fff" stroke="#e2e8f0" />
      <circle cx="57" cy="28" r="6.5" fill="#fff" stroke="#e2e8f0" />
    </svg>
  );
}
