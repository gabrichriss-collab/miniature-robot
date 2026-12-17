/** Liten pil til knapper og tekstlenker (samme tegning som paa forsiden). */
export default function ButtonArrow() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={1.4}>
      <path d="M2 8h11.5M9 3.5 13.5 8 9 12.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
