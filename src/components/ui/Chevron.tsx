/** Flecha de los desplegables: gira cuando el <details className="group"> está abierto. */
export function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`h-7 w-7 shrink-0 transition-transform duration-300 group-open:rotate-180 motion-reduce:transition-none ${className}`}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}
