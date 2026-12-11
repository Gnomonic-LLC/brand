import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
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
};
/** The default accent: gold, switching for dark mode. Pass any color as `accent` instead. */
export const GOLD = "teamstead-gold";
const MUTED = "teamstead-muted";
// The switching stylesheet. The same rules in every logo on a page are harmless.
const STYLE = `.teamstead-gold{fill:var(--teamstead-gold,${colors.gold})}` +
    `.teamstead-muted{fill:var(--teamstead-muted,${colors.muted})}` +
    `@supports (color:light-dark(#000,#fff)){` +
    `.teamstead-gold{fill:var(--teamstead-gold,light-dark(${colors.gold},${colors.darkGold}))}` +
    `.teamstead-muted{fill:var(--teamstead-muted,light-dark(${colors.muted},${colors.darkMuted}))}}`;
/** App icons at this many pixels and below use the simplified mark. */
export const SIMPLE_AT_OR_BELOW = 32;
function a11y(title) {
    return title ? { role: "img", "aria-label": title } : { "aria-hidden": true };
}
// How a shape is painted: currentColor, the switching gold or grey (a plain fill plus the
// class), or a color passed in (in style, so CSS functions such as var() work).
function paint(color) {
    if (color === "currentColor")
        return { fill: color };
    if (color === GOLD)
        return { fill: colors.gold, className: GOLD };
    if (color === MUTED)
        return { fill: colors.muted, className: MUTED };
    return { style: { fill: color } };
}
/** The column mark on its 100 x 90 grid: a top bar, a centre column, two gold columns. */
function MarkShape({ ink, accent }) {
    return (_jsxs(_Fragment, { children: [_jsx("rect", { width: "100", height: "17", rx: "8.5", ...paint(ink) }), _jsx("rect", { x: "41.5", y: "24", width: "17", height: "66", rx: "8.5", ...paint(ink) }), _jsx("rect", { x: "13", y: "24", width: "17", height: "42", rx: "8.5", ...paint(accent) }), _jsx("rect", { x: "70", y: "24", width: "17", height: "42", rx: "8.5", ...paint(accent) })] }));
}
/** The symbol alone. `size` is its width in pixels. `tone="mono"` is one colour. */
export function Mark({ size = 64, tone = "color", accent = GOLD, title, ...rest }) {
    const a = tone === "mono" ? "currentColor" : accent;
    return (_jsxs("svg", { width: size, height: (size * 90) / 100, viewBox: "0 0 100 90", ...a11y(title), ...rest, children: [a === GOLD && _jsx("style", { children: STYLE }), _jsx(MarkShape, { ink: "currentColor", accent: a })] }));
}
/** TEAMSTEAD OPS alone, one colour. `height` in pixels. */
export function Wordmark({ height = 16, title, ...rest }) {
    const [, , w, h] = ART.wordmark.viewBox.split(" ").map(Number);
    return (_jsx("svg", { width: (height * w) / h, height: height, viewBox: ART.wordmark.viewBox, ...a11y(title), ...rest, children: _jsx("path", { d: ART.wordmark.ink, fill: "currentColor" }) }));
}
/**
 * The lockup. "horizontal" (the primary one) has the BY GNOMONIC tagline unless
 * `tagline={false}`; "stacked" always has it. `height` in pixels. `tone="mono"` is one colour.
 */
export function Lockup({ layout = "horizontal", tagline = true, height = 40, tone = "color", accent = GOLD, title, ...rest }) {
    const art = layout === "stacked" ? ART.stacked : tagline ? ART.horizontalTagline : ART.horizontal;
    const [, , w, h] = art.viewBox.split(" ").map(Number);
    const mono = tone === "mono";
    const a = mono ? "currentColor" : accent;
    const hasTagline = "muted" in art;
    return (_jsxs("svg", { width: (height * w) / h, height: height, viewBox: art.viewBox, ...a11y(title), ...rest, children: [!mono && (a === GOLD || hasTagline) && _jsx("style", { children: STYLE }), _jsx("g", { transform: layout === "stacked" ? `translate(${Math.round(((w - 102) / 2) * 100) / 100} 0)` : undefined, children: _jsx(MarkShape, { ink: "currentColor", accent: a }) }), _jsx("path", { d: art.ink, fill: "currentColor" }), hasTagline && _jsx("path", { d: art.muted, ...paint(mono ? "currentColor" : MUTED) })] }));
}
const ICONS = {
    dark: { bg: colors.iconTile, fg: colors.white, accent: colors.darkGold },
    light: { bg: colors.white, fg: colors.ink, accent: colors.gold, border: "#D9D9D6" },
    gold: { bg: colors.darkGold, fg: colors.ink, accent: colors.ink },
};
/**
 * The rounded-square app icon; dark is the primary one. `fullBleed` is a plain square, for
 * iOS and Android to mask. At 32 px and below it uses the simplified mark (bar and one column).
 */
export function AppIcon({ size = 64, theme = "dark", fullBleed = false, title, ...rest }) {
    const t = ICONS[theme];
    return (_jsxs("svg", { width: size, height: size, viewBox: "0 0 100 100", ...a11y(title), ...rest, children: [t.border && !fullBleed
                ? _jsx("rect", { x: "0.5", y: "0.5", width: "99", height: "99", rx: "22", fill: t.bg, stroke: t.border, strokeWidth: "1" })
                : _jsx("rect", { width: "100", height: "100", rx: fullBleed ? undefined : 22.4, fill: t.bg }), size <= SIMPLE_AT_OR_BELOW ? (_jsxs(_Fragment, { children: [_jsx("rect", { x: "24", y: "22", width: "52", height: "16", rx: "8", fill: t.fg }), _jsx("rect", { x: "42", y: "46", width: "16", height: "28", rx: "8", fill: t.accent })] })) : (_jsxs("g", { transform: "translate(25 27.5) scale(0.5)", children: [_jsx("rect", { width: "100", height: "17", rx: "8.5", fill: t.fg }), _jsx("rect", { x: "41.5", y: "24", width: "17", height: "66", rx: "8.5", fill: t.fg }), _jsx("rect", { x: "13", y: "24", width: "17", height: "42", rx: "8.5", fill: t.accent }), _jsx("rect", { x: "70", y: "24", width: "17", height: "42", rx: "8.5", fill: t.accent })] }))] }));
}
