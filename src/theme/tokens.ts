/**
 * PlumberLists theme tokens: the ONE file to edit when porting this theme
 * to hvaclists / roofinglists / solarlists. See docs/theme.md.
 *
 * Style system (shared across the *lists directories): dark "ink" canvas,
 * condensed uppercase display type (Anton), italic serif accents
 * (Instrument Serif), mono eyebrows/buttons (JetBrains Mono), Montserrat body,
 * hairline borders and pill buttons.
 *
 * Identity (per site): accent color family, logo mark, hero illustration.
 */

export const themeTokens = {
  /** Identity: water-blue accent family. */
  identity: {
    /** Main accent: buttons, links, logo half, focus ring. */
    accent: "#3AB4F2",
    /** Lighter accent: hovers and the hero gradient highlight. */
    accentSoft: "#8FD6FA",
    /** Deep accent: hero gradient base. */
    accentDeep: "#0E4C78",
    /** Featured (paid placement) badge: aqua, so it reads apart from buttons. */
    featured: "#5FE0C6",
    featuredForeground: "#03231D",
    /** Logo: wordmark is split into these two halves; the second uses the accent. */
    logoWords: ["Plumber", "Lists"] as const,
    /** Logo icon: "drop" = water drop in a pipe-elbow ring (see logo-mark.tsx). */
    logoIcon: "drop" as const,
    /** Hero: CSS/SVG illustration, no photo. "pipes" = flowing pipe lines + ripples. */
    heroArt: "pipes" as const,
  },
  /** Shared palette (dark canvas). Keep identical across the *lists sites. */
  palette: {
    background: "#0A1016",
    foreground: "#EEF2F5",
    card: "#111A23",
    muted: "#16222D",
    mutedForeground: "#97A6B3",
    border: "#24323F",
    /** Form field borders: a step lighter than hairlines. */
    input: "#34485A",
    shadow: "0 18px 40px rgba(0,0,0,.35)",
    radius: "6px",
  },
} as const;

/** Flattened shape consumed by layout.tsx (CSS custom properties). */
export const siteTheme = {
  background: themeTokens.palette.background,
  foreground: themeTokens.palette.foreground,
  card: themeTokens.palette.card,
  primary: themeTokens.identity.accent,
  primaryForeground: "#04131D",
  muted: themeTokens.palette.muted,
  mutedForeground: themeTokens.palette.mutedForeground,
  accent: themeTokens.identity.featured,
  accentForeground: themeTokens.identity.featuredForeground,
  border: themeTokens.palette.border,
  input: themeTokens.palette.input,
  featured: themeTokens.identity.featured,
  ring: themeTokens.identity.accent,
  radius: themeTokens.palette.radius,
  shadow: themeTokens.palette.shadow,
  accentSoft: themeTokens.identity.accentSoft,
  accentDeep: themeTokens.identity.accentDeep,
} as const;
