// Ornamen mandala bergaya henna (SVG, dekoratif)
export default function Mandala({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="0.9" className={className} aria-hidden focusable="false">
      {Array.from({ length: 12 }).map((_, i) => (
        <ellipse key={`p${i}`} cx="100" cy="56" rx="9" ry="30" transform={`rotate(${i * 30} 100 100)`} />
      ))}
      {Array.from({ length: 12 }).map((_, i) => (
        <circle key={`d${i}`} cx="100" cy="20" r="3" transform={`rotate(${i * 30 + 15} 100 100)`} />
      ))}
      {Array.from({ length: 24 }).map((_, i) => (
        <path key={`l${i}`} d="M100 6 L103 14 L100 22 L97 14 Z" transform={`rotate(${i * 15} 100 100)`} />
      ))}
      <circle cx="100" cy="100" r="16" />
      <circle cx="100" cy="100" r="42" />
      <circle cx="100" cy="100" r="86" />
      <circle cx="100" cy="100" r="96" strokeDasharray="2 4" />
    </svg>
  );
}
