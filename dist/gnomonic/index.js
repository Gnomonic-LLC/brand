import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { ACCENT, colors } from "./colors.js";
import { SMALL_BELOW, SYMBOL, SYMBOL_SMALL, WORDMARK } from "./paths.js";
export { ACCENT, colors } from "./colors.js";
export { SMALL_BELOW, SYMBOL, SYMBOL_SMALL, WORDMARK } from "./paths.js";
function a11y(title) {
    return title ? { role: "img", "aria-label": title } : { "aria-hidden": true };
}
const LINE = { fill: "none", strokeLinecap: "butt", strokeLinejoin: "miter" };
/** The symbol's drawing, for use inside an <svg> on the 100 x 60 grid. */
function SymbolShape({ tone, small, accent, ink }) {
    if (small)
        return _jsx("path", { ...LINE, stroke: ink, strokeWidth: SYMBOL_SMALL.stroke, d: SYMBOL_SMALL.mono });
    if (tone === "mono")
        return _jsx("path", { ...LINE, stroke: ink, strokeWidth: SYMBOL.stroke, d: SYMBOL.mono });
    return (_jsxs("g", { ...LINE, strokeWidth: SYMBOL.stroke, children: [_jsx("path", { stroke: ink, d: SYMBOL.frame }), _jsx("path", { stroke: accent, d: SYMBOL.bar })] }));
}
/**
 * The symbol alone (the "mark"). `size` is its width in pixels (height is 0.6 of it). Two-colour by default;
 * `tone="mono"` is one colour. Below 64 px it is always the heavier one-colour drawing.
 */
export function Mark({ size = 64, tone = "color", accent = ACCENT, title, ...rest }) {
    return (_jsx("svg", { width: size, height: (size * 60) / 100, viewBox: SYMBOL.viewBox, ...a11y(title), ...rest, children: _jsx(SymbolShape, { tone: tone, small: size < SMALL_BELOW, accent: accent, ink: "currentColor" }) }));
}
/** The wordmark, one colour. `height` in pixels. "compact" has tighter tracking for small spaces. */
export function Wordmark({ height = 16, variant = "primary", title, ...rest }) {
    const w = WORDMARK[variant];
    return (_jsxs("svg", { width: (height * w.width) / 60, height: height, viewBox: `0 0 ${w.width} 60`, ...a11y(title), ...rest, children: [_jsx("g", { fill: "currentColor", children: w.filled.map((d) => _jsx("path", { d: d }, d)) }), _jsx("g", { ...LINE, stroke: "currentColor", strokeWidth: WORDMARK.stroke, children: w.stroked.map((d) => _jsx("path", { d: d }, d)) })] }));
}
/** The stacked lockup: the symbol centred above the primary wordmark. `width` in pixels. */
export function Lockup({ width = 240, tone = "color", accent = ACCENT, title, ...rest }) {
    const w = WORDMARK.primary;
    return (_jsxs("svg", { width: width, height: (width * 204) / 952, viewBox: "0 0 952 204", ...a11y(title), ...rest, children: [_jsx("g", { transform: "translate(396 0) scale(1.6)", children: _jsx(SymbolShape, { tone: tone, small: false, accent: accent, ink: "currentColor" }) }), _jsxs("g", { transform: "translate(0 144)", children: [_jsx("g", { fill: "currentColor", children: w.filled.map((d) => _jsx("path", { d: d }, d)) }), _jsx("g", { ...LINE, stroke: "currentColor", strokeWidth: WORDMARK.stroke, children: w.stroked.map((d) => _jsx("path", { d: d }, d)) })] })] }));
}
const ICONS = {
    dark: { bg: colors.nearBlack, fg: colors.white, accent: colors.lightCopper },
    light: { bg: colors.white, fg: colors.ink, accent: colors.copper, border: "#D6D6D6" },
    copper: { bg: colors.copper, fg: colors.white },
    ink: { bg: colors.ink, fg: colors.white },
};
/**
 * The rounded-square app icon. `fullBleed` is a plain square, for iOS and Android to mask.
 * At 48 px and below it uses the heavier one-colour symbol.
 */
export function AppIcon({ size = 64, theme = "dark", fullBleed = false, title, ...rest }) {
    const t = ICONS[theme];
    const rx = fullBleed ? undefined : 22.4;
    return (_jsxs("svg", { width: size, height: size, viewBox: "0 0 100 100", ...a11y(title), ...rest, children: [t.border && !fullBleed
                ? _jsx("rect", { x: "0.5", y: "0.5", width: "99", height: "99", rx: "22", fill: t.bg, stroke: t.border, strokeWidth: "1" })
                : _jsx("rect", { width: "100", height: "100", rx: rx, fill: t.bg }), _jsx("g", { transform: "translate(12.5 27.5) scale(0.75)", children: _jsx(SymbolShape, { tone: t.accent ? "color" : "mono", small: size <= 48, accent: t.accent ?? t.fg, ink: t.fg }) })] }));
}
