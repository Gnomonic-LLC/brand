// The Gnomonic palette. Mostly ink on white; copper is a rare accent (the symbol's crossbar,
// a few controls). Light copper is for dark backgrounds only. No gradients, shadows or effects.
export const colors = {
  ink: "#161616",
  white: "#FFFFFF",
  nearBlack: "#0F0F0F",
  copper: "#B4541A",
  lightCopper: "#DD864D",
} as const;

// The accent the components draw with. In a Mantine app with the "Paper + Copper" theme,
// --mantine-color-copper-filled is copper on light pages and light copper on dark ones, so the
// symbol follows the color scheme. --gnomonic-copper overrides it; plain copper is the fallback.
export const ACCENT = `var(--gnomonic-copper, var(--mantine-color-copper-filled, ${colors.copper}))`;
