// Gnomonic's logo as React components. They are plain <svg>, with no styling library, so any
// app can use them. Ink parts are drawn in currentColor: set the text color around them (in
// Mantine, c="var(--mantine-color-text)") and they follow light and dark mode. The copper
// crossbar uses ACCENT (see colors.ts). App icons have fixed colors, as icons do.
//
// Pass `title` to name the logo for screen readers; without it the logo is hidden from them.
// Any other <svg> prop (className, style, width) passes through.
//
// The pack's rules, which the components follow: below 64 px the symbol is one colour and
// heavier; don't put the symbol beside the wordmark (it repeats the G), use <Lockup> instead.
// Components: <Mark> (the symbol), <Wordmark>, <Lockup> (stacked), <AppIcon>.

import type { SVGProps } from "react";
import { ACCENT, colors } from "./colors.js";
import { SMALL_BELOW, SYMBOL, SYMBOL_SMALL, WORDMARK } from "./paths.js";

export { ACCENT, colors } from "./colors.js";
export { SMALL_BELOW, SYMBOL, SYMBOL_SMALL, WORDMARK } from "./paths.js";

type SvgProps = Omit<SVGProps<SVGSVGElement>, "children" | "viewBox" | "title">;
type Named = { title?: string };

function a11y(title?: string) {
  return title ? { role: "img", "aria-label": title } : { "aria-hidden": true as const };
}

const LINE = { fill: "none", strokeLinecap: "butt", strokeLinejoin: "miter" } as const;

/** The symbol's drawing, for use inside an <svg> on the 100 x 60 grid. */
function SymbolShape({ tone, small, accent, ink }: { tone: "color" | "mono"; small: boolean; accent: string; ink: string }) {
  if (small) return <path {...LINE} stroke={ink} strokeWidth={SYMBOL_SMALL.stroke} d={SYMBOL_SMALL.mono} />;
  if (tone === "mono") return <path {...LINE} stroke={ink} strokeWidth={SYMBOL.stroke} d={SYMBOL.mono} />;
  return (
    <g {...LINE} strokeWidth={SYMBOL.stroke}>
      <path stroke={ink} d={SYMBOL.frame} />
      <path stroke={accent} d={SYMBOL.bar} />
    </g>
  );
}

/**
 * The symbol alone (the "mark"). `size` is its width in pixels (height is 0.6 of it). Two-colour by default;
 * `tone="mono"` is one colour. Below 64 px it is always the heavier one-colour drawing.
 */
export function Mark({ size = 64, tone = "color", accent = ACCENT, title, ...rest }: SvgProps & Named & {
  size?: number;
  tone?: "color" | "mono";
  accent?: string;
}) {
  return (
    <svg width={size} height={(size * 60) / 100} viewBox={SYMBOL.viewBox} {...a11y(title)} {...rest}>
      <SymbolShape tone={tone} small={size < SMALL_BELOW} accent={accent} ink="currentColor" />
    </svg>
  );
}

/** The wordmark, one colour. `height` in pixels. "compact" has tighter tracking for small spaces. */
export function Wordmark({ height = 16, variant = "primary", title, ...rest }: SvgProps & Named & {
  height?: number;
  variant?: "primary" | "compact";
}) {
  const w = WORDMARK[variant];
  return (
    <svg width={(height * w.width) / 60} height={height} viewBox={`0 0 ${w.width} 60`} {...a11y(title)} {...rest}>
      <g fill="currentColor">
        {w.filled.map((d) => <path key={d} d={d} />)}
      </g>
      <g {...LINE} stroke="currentColor" strokeWidth={WORDMARK.stroke}>
        {w.stroked.map((d) => <path key={d} d={d} />)}
      </g>
    </svg>
  );
}

/** The stacked lockup: the symbol centred above the primary wordmark. `width` in pixels. */
export function Lockup({ width = 240, tone = "color", accent = ACCENT, title, ...rest }: SvgProps & Named & {
  width?: number;
  tone?: "color" | "mono";
  accent?: string;
}) {
  const w = WORDMARK.primary;
  return (
    <svg width={width} height={(width * 204) / 952} viewBox="0 0 952 204" {...a11y(title)} {...rest}>
      <g transform="translate(396 0) scale(1.6)">
        <SymbolShape tone={tone} small={false} accent={accent} ink="currentColor" />
      </g>
      <g transform="translate(0 144)">
        <g fill="currentColor">
          {w.filled.map((d) => <path key={d} d={d} />)}
        </g>
        <g {...LINE} stroke="currentColor" strokeWidth={WORDMARK.stroke}>
          {w.stroked.map((d) => <path key={d} d={d} />)}
        </g>
      </g>
    </svg>
  );
}

export type AppIconTheme = "dark" | "light" | "copper" | "ink";

const ICONS: Record<AppIconTheme, { bg: string; fg: string; accent?: string; border?: string }> = {
  dark: { bg: colors.nearBlack, fg: colors.white, accent: colors.lightCopper },
  light: { bg: colors.white, fg: colors.ink, accent: colors.copper, border: "#D6D6D6" },
  copper: { bg: colors.copper, fg: colors.white },
  ink: { bg: colors.ink, fg: colors.white },
};

/**
 * The rounded-square app icon. `fullBleed` is a plain square, for iOS and Android to mask.
 * At 48 px and below it uses the heavier one-colour symbol.
 */
export function AppIcon({ size = 64, theme = "dark", fullBleed = false, title, ...rest }: SvgProps & Named & {
  size?: number;
  theme?: AppIconTheme;
  fullBleed?: boolean;
}) {
  const t = ICONS[theme];
  const rx = fullBleed ? undefined : 22.4;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" {...a11y(title)} {...rest}>
      {t.border && !fullBleed
        ? <rect x="0.5" y="0.5" width="99" height="99" rx="22" fill={t.bg} stroke={t.border} strokeWidth="1" />
        : <rect width="100" height="100" rx={rx} fill={t.bg} />}
      <g transform="translate(12.5 27.5) scale(0.75)">
        <SymbolShape tone={t.accent ? "color" : "mono"} small={size <= 48} accent={t.accent ?? t.fg} ink={t.fg} />
      </g>
    </svg>
  );
}
