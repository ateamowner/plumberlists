# Theme (pilot): shared *lists style system

PlumberLists is the pilot for a shared look across the *lists directories
(plumberlists, hvaclists, roofinglists, solarlists). The style system is
shared. Each site keeps its own identity: accent color, logo mark and hero art.

## Where things live

| What | File |
| --- | --- |
| Theme tokens (identity + palette) | `src/theme/tokens.ts` |
| Logo mark (inline SVG icon + split wordmark) | `src/theme/logo-mark.tsx` |
| Hero illustration (CSS/SVG, no photos) | `src/theme/hero-art.tsx` |
| Type scale, fonts, pill buttons, grain, glow | `src/app/globals.css` |
| Font loading + CSS variables from tokens | `src/app/layout.tsx` |

`src/config/site.ts` re-exports the tokens as `site.theme`, so existing code
keeps working.

## Style system (keep the same on every site)

- Dark canvas: background `#0A1016`, cards `#111A23`, ink `#EEF2F5`,
  muted text `#97A6B3`, hairline borders `#24323F`, field borders `#34485A`.
- Type: Anton for display headings (uppercase, condensed), Instrument Serif
  italic for the hero subline, JetBrains Mono for eyebrows, labels, nav and
  buttons (uppercase, tracked), Montserrat for body copy. All load through
  `next/font/google` (self-hosted at build, no runtime Google Fonts call).
- Buttons are pills (`.type-button` + `rounded-full`): filled accent for the
  main action, hairline outline for the secondary one.
- Cards: 6px radius (`rounded-card`), hairline border, accent border on hover.
- Hero: full-bleed band with a radial accent glow, a static grain overlay and
  the site's SVG art. City and service pages get the same glow behind the
  heading.

## Identity (change per site)

PlumberLists values in `themeTokens.identity`:

| Token | Value | Use |
| --- | --- | --- |
| `accent` | `#3AB4F2` (water blue) | buttons, links, logo "LISTS", focus ring |
| `accentSoft` | `#8FD6FA` | button hover, pipe glow |
| `accentDeep` | `#0E4C78` | hero radial glow |
| `featured` | `#5FE0C6` (aqua) / fg `#03231D` | "Featured (paid placement)" badge |
| `logoWords` | `["Plumber", "Lists"]` | split wordmark |
| `logoIcon` | `drop` | water drop inside a rounded pipe-elbow ring |
| `heroArt` | `pipes` | pipe runs, couplings, ripples, water drop |

## Porting to another *lists site

1. Copy `src/theme/`, `src/app/globals.css`, and the font/`themeVars` block in
   `src/app/layout.tsx`.
2. Edit `themeTokens.identity` only: new accent family, `logoWords`, and
   replace the icon path in `logo-mark.tsx` and the art in `hero-art.tsx`
   (e.g. a flame/snowflake for HVAC, a roof ridge for roofing, a sun/panel
   grid for solar).
3. Apply the same component class changes (headings, pills, cards) as this PR.
4. Run the parity check: same page count, titles, canonicals, JSON-LD,
   headings, links, form actions, lead attributes, gtag and AdSense code.

## Rules this theme must not break

- No A Team branding, phone or services on any directory.
- No copy changes, "Best" stays in titles/H1s only.
- Forms keep posting to FormSubmit; no visible inbox address or mailto.
- GA4, lead-tracking attributes, AdSense loader and the bottom AdSlot stay.
