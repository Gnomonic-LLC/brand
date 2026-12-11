// Teamstead's logo, "by Gnomonic", as React components: import from "@gnomonic/brand/teamstead".
// Plain <svg>, no styling library. Ink parts are drawn in currentColor, so they follow the
// text color. App icons have fixed colors, as icons do.
//
// Gold and the tagline grey: each shape has the light value as a plain fill, so it is right in
// every browser. Where the browser supports CSS light-dark(), a small stylesheet in the svg
// switches them to the dark values when the page's color-scheme is dark (Mantine sets
// color-scheme; a page without Mantine sets it on <html>). --teamstead-gold and
// --teamstead-muted override them.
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

/** The default accent: gold, switching for dark mode. Pass any color as `accent` instead. */
export const GOLD = "teamstead-gold";
const MUTED = "teamstead-muted";

// The switching stylesheet. The same rules in every logo on a page are harmless.
const STYLE =
  `.teamstead-gold{fill:var(--teamstead-gold,${colors.gold})}` +
  `.teamstead-muted{fill:var(--teamstead-muted,${colors.muted})}` +
  `@supports (color:light-dark(#000,#fff)){` +
  `.teamstead-gold{fill:var(--teamstead-gold,light-dark(${colors.gold},${colors.darkGold}))}` +
  `.teamstead-muted{fill:var(--teamstead-muted,light-dark(${colors.muted},${colors.darkMuted}))}}`;

/** App icons at this many pixels and below use the simplified mark. */
export const SIMPLE_AT_OR_BELOW = 32;

type SvgProps = Omit<SVGProps<SVGSVGElement>, "children" | "viewBox" | "title">;
type Named = { title?: string };

function a11y(title?: string) {
  return title ? { role: "img", "aria-label": title } : { "aria-hidden": true as const };
}

// How a shape is painted: currentColor, the switching gold or grey (a plain fill plus the
// class), or a color passed in (in style, so CSS functions such as var() work).
function paint(color: string): { fill?: string; className?: string; style?: CSSProperties } {
  if (color === "currentColor") return { fill: color };
  if (color === GOLD) return { fill: colors.gold, className: GOLD };
  if (color === MUTED) return { fill: colors.muted, className: MUTED };
  return { style: { fill: color } };
}

/** The column mark on its 100 x 90 grid: a top bar, a centre column, two gold columns. */
function MarkShape({ ink, accent }: { ink: string; accent: string }) {
  return (
    <>
      <rect width="100" height="17" rx="8.5" {...paint(ink)} />
      <rect x="41.5" y="24" width="17" height="66" rx="8.5" {...paint(ink)} />
      <rect x="13" y="24" width="17" height="42" rx="8.5" {...paint(accent)} />
      <rect x="70" y="24" width="17" height="42" rx="8.5" {...paint(accent)} />
    </>
  );
}

/** The symbol alone. `size` is its width in pixels. `tone="mono"` is one colour. */
export function Mark({ size = 64, tone = "color", accent = GOLD, title, ...rest }: SvgProps & Named & {
  size?: number;
  tone?: "color" | "mono";
  accent?: string;
}) {
  const a = tone === "mono" ? "currentColor" : accent;
  return (
    <svg width={size} height={(size * 90) / 100} viewBox="0 0 100 90" {...a11y(title)} {...rest}>
      {a === GOLD && <style>{STYLE}</style>}
      <MarkShape ink="currentColor" accent={a} />
    </svg>
  );
}

/** TEAMSTEAD OPS alone, one colour. `height` in pixels. */
export function Wordmark({ height = 16, title, ...rest }: SvgProps & Named & { height?: number }) {
  const [, , w, h] = ART.wordmark.viewBox.split(" ").map(Number);
  return (
    <svg width={(height * w) / h} height={height} viewBox={ART.wordmark.viewBox} {...a11y(title)} {...rest}>
      <path d={ART.wordmark.ink} fill="currentColor" />
    </svg>
  );
}

type LockupLayout =
  | { layout?: "horizontal"; tagline?: boolean }
  // The stacked lockup always has the tagline.
  | { layout: "stacked"; tagline?: true };

/**
 * The lockup. "horizontal" (the primary one) has the BY GNOMONIC tagline unless
 * `tagline={false}`; "stacked" always has it. `height` in pixels. `tone="mono"` is one colour.
 */
export function Lockup({ layout = "horizontal", tagline = true, height = 40, tone = "color", accent = GOLD, title, ...rest }: SvgProps & Named & LockupLayout & {
  height?: number;
  tone?: "color" | "mono";
  accent?: string;
}) {
  const art = layout === "stacked" ? ART.stacked : tagline ? ART.horizontalTagline : ART.horizontal;
  const [, , w, h] = art.viewBox.split(" ").map(Number);
  const mono = tone === "mono";
  const a = mono ? "currentColor" : accent;
  const hasTagline = "muted" in art;
  return (
    <svg width={(height * w) / h} height={height} viewBox={art.viewBox} {...a11y(title)} {...rest}>
      {!mono && (a === GOLD || hasTagline) && <style>{STYLE}</style>}
      {/* Centred over the wordmark as in the stacked masters: 151 at the old 404-wide art, 226.07 now. */}
      <g transform={layout === "stacked" ? `translate(${Math.round(((w - 102) / 2) * 100) / 100} 0)` : undefined}>
        <MarkShape ink="currentColor" accent={a} />
      </g>
      <path d={art.ink} fill="currentColor" />
      {hasTagline && <path d={art.muted} {...paint(mono ? "currentColor" : MUTED)} />}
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
