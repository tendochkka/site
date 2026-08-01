interface LogoProps {
  size?: number;
  className?: string;
  title?: string;
}

/**
 * Personal mark: an "A" built from a code bracket + terminal caret.
 * Uses currentColor so it can be tinted with design tokens.
 */
export function Logo({ size = 32, className = "", title }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      role={title ? "img" : "presentation"}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={className}
    >
      <rect
        x="2"
        y="2"
        width="44"
        height="44"
        rx="12"
        stroke="currentColor"
        strokeOpacity="0.35"
        strokeWidth="2"
      />
      <path
        d="M13 35 24 12l11 23"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M18.5 28.5h11" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="35" cy="35" r="3" fill="currentColor" />
    </svg>
  );
}

export function LogoWordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <Logo size={28} className="text-accent" title="Andrey" />
      <span className="font-mono text-sm font-semibold tracking-[0.18em] text-foreground">
        A<span className="text-accent">.</span>DEV
      </span>
    </span>
  );
}
