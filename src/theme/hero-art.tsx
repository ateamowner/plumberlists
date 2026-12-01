/**
 * PlumberLists hero illustration: pure CSS/SVG (no photos, no licensing).
 * Flowing pipe runs with elbows and joints, concentric water ripples and a
 * blue radial glow, all drawn from theme tokens. Decorative only.
 */
export function HeroArt() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="hero-glow absolute inset-0" />
      <svg
        className="absolute right-[-30%] top-1/2 h-[115%] w-auto -translate-y-1/2 opacity-[0.4] sm:right-[-8%] lg:right-[2%]"
        viewBox="0 0 600 600"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
      >
        <g stroke="var(--primary)" strokeWidth="1.2" opacity=".55">
          <circle cx="420" cy="300" r="40" />
          <circle cx="420" cy="300" r="85" opacity=".75" />
          <circle cx="420" cy="300" r="135" opacity=".5" />
          <circle cx="420" cy="300" r="190" opacity=".32" />
          <circle cx="420" cy="300" r="250" opacity=".18" />
        </g>
        <g stroke="var(--accent-soft)" strokeWidth="10" strokeLinecap="round" opacity=".16">
          <path d="M-20 120H260a60 60 0 0 1 60 60v60" />
          <path d="M620 470H470a50 50 0 0 1-50-50v-40" />
        </g>
        <g stroke="var(--primary)" strokeWidth="1.6" strokeLinecap="round">
          <path d="M-20 120H260a60 60 0 0 1 60 60v60" />
          <path d="M620 470H470a50 50 0 0 1-50-50v-40" />
        </g>
        <g fill="var(--background)" stroke="var(--primary)" strokeWidth="1.6">
          <rect x="190" y="108" width="14" height="24" rx="3" />
          <rect x="308" y="214" width="24" height="14" rx="3" />
          <rect x="520" y="458" width="14" height="24" rx="3" />
        </g>
        <path
          d="M420 262c11 13 18 23 18 32a18 18 0 0 1-36 0c0-9 7-19 18-32Z"
          fill="var(--primary)"
        />
      </svg>
      <div className="grain absolute inset-0" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-background" />
    </div>
  );
}
