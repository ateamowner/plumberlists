import { themeTokens } from "@/theme/tokens";

/**
 * PlumberLists logo: a water drop inside a pipe-elbow ring, plus a split
 * wordmark ("PLUMBER" in ink, "LISTS" in the accent). The visible text
 * content stays "PlumberLists" for screen readers and crawlers.
 */
export function LogoIcon({ size = 30 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-hidden="true"
      focusable="false"
      className="shrink-0"
    >
      <rect x="1.5" y="1.5" width="29" height="29" rx="8" fill="none" stroke="var(--primary)" strokeWidth="1.6" />
      <path d="M1.5 12h6a4 4 0 0 0 4-4V1.5" fill="none" stroke="var(--primary)" strokeWidth="1.6" opacity=".45" />
      <path
        d="M16 7.5c3.6 4.3 6 7.6 6 10.6a6 6 0 0 1-12 0c0-3 2.4-6.3 6-10.6Z"
        fill="var(--primary)"
      />
      <path d="M13.4 18.6a2.8 2.8 0 0 0 2.4 2.6" fill="none" stroke="var(--background)" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  const [first, second] = themeTokens.identity.logoWords;
  return (
    <span className={`font-display uppercase leading-none tracking-[0.06em] ${className}`}>
      <span>{first}</span>
      <span className="text-primary">{second}</span>
    </span>
  );
}
