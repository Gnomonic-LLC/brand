// Teamstead's logo, "by Gnomonic", as React components: import from "@gnomonic/brand/teamstead".
// Plain <svg>, no styling library. Ink parts are drawn in currentColor, so they follow the
// text color. Gold and the tagline grey switch between their light and dark values with CSS
// light-dark(), which follows the page's color-scheme (Mantine sets it); --teamstead-gold and
// --teamstead-muted override them. App icons have fixed colors, as icons do.
//
// Pass `title` to name the logo for screen readers; without it the logo is hidden from them.
// Any other <svg> prop passes through.
//
// Components: <Mark> (the column symbol), <Wordmark>, <Lockup> (horizontal, with the
// BY GNOMONIC tagline by default, or stacked), <AppIcon>.

import type { CSSProperties, SVGProps } from "react";
import { ART } from "./art.js";

export const colors = {
  ink: "#26292E",
  gold: "#B57A00",
  muted: "#55565A",
  cream: "#F5F4F1",
  white: "#FFFFFF",
  darkGold: "#F2B705",
  darkMuted: "#A3A5AA",
  darkBackground: "#1A1C20",
  iconTile: "#26292E",
} as const;

export const GOLD = `var(--teamstead-gold, light-dark(${colors.gold}, ${colors.darkGold}))`;
export const MUTED = `var(--teamstead-muted, light-dark(${colors.muted}, ${colors.darkMuted}))`;

/** App icons at this many pixels and below use the simplified mark. */
export const SIMPLE_AT_OR_BELOW = 32;

type SvgProps = Omit<SVGProps<SVGSVGElement>, "children" | "viewBox" | "title">;
type Named = { title?: string };

function a11y(title?: string) {
  return title ? { role: "img", "aria-label": title } : { "aria-hidden": true as const };
}

// Colors go in style, so CSS functions (var, light-dark) work in every browser.
const fill = (color: string): { style: CSSProperties } => ({ style: { fill: color } });

/** The column mark on its 100 x 90 grid: a top bar, a centre column, two gold columns. */
function MarkShape({ ink, accent }: { ink: string; accent: string }) {
  return (
    <>
      <rect width="100" height="17" rx="8.5" {...fill(ink)} />
      <rect x="41.5" y="24" width="17" height="66" rx="8.5" {...fill(ink)} />
      <rect x="13" y="24" width="17" height="42" rx="8.5" {...fill(accent)} />
      <rect x="70" y="24" width="17" height="42" rx="8.5" {...fill(accent)} />
    </>
  );
}

/** The symbol alone. `size` is its width in pixels. `tone="mono"` is one colour. */
export function Mark({ size = 64, tone = "color", accent = GOLD, title, ...rest }: SvgProps & Named & {
  size?: number;
  tone?: "color" | "mono";
  accent?: string;
}) {
  return (
    <svg width={size} height={(size * 90) / 100} viewBox="0 0 100 90" {...a11y(title)} {...rest}>
      <MarkShape ink="currentColor" accent={tone === "mono" ? "currentColor" : accent} />
    </svg>
  );
}

/** TEAMSTEAD alone, one colour. `height` in pixels. */
export function Wordmark({ height = 16, title, ...rest }: SvgProps & Named & { height?: number }) {
  const [, , w, h] = ART.wordmark.viewBox.split(" ").map(Number);
  return (
    <svg width={(height * w) / h} height={height} viewBox={ART.wordmark.viewBox} {...a11y(title)} {...rest}>
      <path d={ART.wordmark.ink} {...fill("currentColor")} />
    </svg>
  );
}

/**
 * The lockup. "horizontal" (the primary one) has the BY GNOMONIC tagline unless
 * `tagline={false}`; "stacked" always has it. `height` in pixels. `tone="mono"` is one colour.
 */
export function Lockup({ layout = "horizontal", tagline = true, height = 40, tone = "color", accent = GOLD, title, ...rest }: SvgProps & Named & {
  layout?: "horizontal" | "stacked";
  tagline?: boolean;
  height?: number;
  tone?: "color" | "mono";
  accent?: string;
}) {
  const art = layout === "stacked" ? ART.stacked : tagline ? ART.horizontalTagline : ART.horizontal;
  const [, , w, h] = art.viewBox.split(" ").map(Number);
  const mono = tone === "mono";
  return (
    <svg width={(height * w) / h} height={height} viewBox={art.viewBox} {...a11y(title)} {...rest}>
      <g transform={layout === "stacked" ? "translate(151 0)" : undefined}>
        <MarkShape ink="currentColor" accent={mono ? "currentColor" : accent} />
      </g>
      <path d={art.ink} {...fill("currentColor")} />
      {"muted" in art && <path d={art.muted} {...fill(mono ? "currentColor" : MUTED)} />}
    </svg>
  );
}

export type AppIconTheme = "dark" | "light" | "gold";

const ICONS: Record<AppIconTheme, { bg: string; fg: string; accent: string; border?: string }> = {
  dark: { bg: colors.iconTile, fg: colors.white, accent: colors.darkGold },
  light: { bg: colors.white, fg: colors.ink, accent: colors.gold, border: "#D9D9D6" },
  gold: { bg: colors.darkGold, fg: colors.ink, accent: colors.ink },
};

/**
 * The rounded-square app icon; dark is the primary one. `fullBleed` is a plain square, for
 * iOS and Android to mask. At 32 px and below it uses the simplified mark (bar and one column).
 */
export function AppIcon({ size = 64, theme = "dark", fullBleed = false, title, ...rest }: SvgProps & Named & {
  size?: number;
  theme?: AppIconTheme;
  fullBleed?: boolean;
}) {
  const t = ICONS[theme];
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" {...a11y(title)} {...rest}>
      {t.border && !fullBleed
        ? <rect x="0.5" y="0.5" width="99" height="99" rx="22" fill={t.bg} stroke={t.border} strokeWidth="1" />
        : <rect width="100" height="100" rx={fullBleed ? undefined : 22.4} fill={t.bg} />}
      {size <= SIMPLE_AT_OR_BELOW ? (
        <>
          <rect x="24" y="22" width="52" height="16" rx="8" fill={t.fg} />
          <rect x="42" y="46" width="16" height="28" rx="8" fill={t.accent} />
        </>
      ) : (
        <g transform="translate(25 27.5) scale(0.5)">
          <rect width="100" height="17" rx="8.5" fill={t.fg} />
          <rect x="41.5" y="24" width="17" height="66" rx="8.5" fill={t.fg} />
          <rect x="13" y="24" width="17" height="42" rx="8.5" fill={t.accent} />
          <rect x="70" y="24" width="17" height="42" rx="8.5" fill={t.accent} />
        </g>
      )}
    </svg>
  );
}
