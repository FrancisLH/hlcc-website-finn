/** Knight on the club's navy roundel. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
      <circle cx="24" cy="24" r="24" fill="#22335c" />
      <circle cx="24" cy="24" r="20.5" fill="none" stroke="#f3f7f3" strokeWidth="1.5" />
      <g transform="translate(6.5 5.5) scale(.88)" fill="#f3f7f3">
        <path d="M12 29c0-6.5 6-8.5 6.5-12.5l-4.7 3c-1.6 1-3.5.6-4.2-.9-.5-1.1-.2-2.3.7-3.2L16 9.5l.3-4.5 4.4 3C27 9 30.5 15 30.5 21.5c0 3-.4 5.2-1 7.5z" />
        <path d="M9.5 31h22v3.5h-22z" />
      </g>
    </svg>
  );
}
