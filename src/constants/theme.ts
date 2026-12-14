/**
 * Design tokens, light theme (from CLAUDE.md "Design tokens").
 * Dark theme tokens are not defined yet.
 * Font family (Figtree) is not loaded yet: it needs a new package.
 */

export const colors = {
  surface: "#F6F5F1",
  raised: "#FFFFFF",
  ink: "#1E2230",
  muted: "#555B6B",
  line: "#E2E1DB",
  brand: "#3B3778",
  brandSoft: "#E8E7F4",
  danger: "#B3261E",
  feed: "#A24A24",
  feedSoft: "#FBE6DA",
  sleep: "#15647A",
  sleepSoft: "#DCEEF3",
  diaper: "#3D6827",
  diaperSoft: "#E4EFD9",
} as const;

/** Font size / line height. Caption (15) is the minimum text size. */
export const type = {
  display: { fontSize: 34, lineHeight: 40 },
  title: { fontSize: 24, lineHeight: 30 },
  headline: { fontSize: 19, lineHeight: 26 },
  body: { fontSize: 18, lineHeight: 26 },
  callout: { fontSize: 17, lineHeight: 24 },
  caption: { fontSize: 15, lineHeight: 20 },
} as const;

export const radius = {
  sm: 8,
  md: 16,
  lg: 20,
  full: 9999,
} as const;

/** Minimum tap targets: 44 for everything, 56 for main buttons. */
export const tapTarget = {
  min: 44,
  main: 56,
} as const;
