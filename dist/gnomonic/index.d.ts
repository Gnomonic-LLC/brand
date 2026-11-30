import type { SVGProps } from "react";
export { ACCENT, colors } from "./colors.js";
export { SMALL_BELOW, SYMBOL, SYMBOL_SMALL, WORDMARK } from "./paths.js";
type SvgProps = Omit<SVGProps<SVGSVGElement>, "children" | "viewBox" | "title">;
type Named = {
    title?: string;
};
/**
 * The symbol alone (the "mark"). `size` is its width in pixels (height is 0.6 of it). Two-colour by default;
 * `tone="mono"` is one colour. Below 64 px it is always the heavier one-colour drawing.
 */
export declare function Mark({ size, tone, accent, title, ...rest }: SvgProps & Named & {
    size?: number;
    tone?: "color" | "mono";
    accent?: string;
}): import("react").JSX.Element;
/** The wordmark, one colour. `height` in pixels. "compact" has tighter tracking for small spaces. */
export declare function Wordmark({ height, variant, title, ...rest }: SvgProps & Named & {
    height?: number;
    variant?: "primary" | "compact";
}): import("react").JSX.Element;
/** The stacked lockup: the symbol centred above the primary wordmark. `width` in pixels. */
export declare function Lockup({ width, tone, accent, title, ...rest }: SvgProps & Named & {
    width?: number;
    tone?: "color" | "mono";
    accent?: string;
}): import("react").JSX.Element;
export type AppIconTheme = "dark" | "light" | "copper" | "ink";
/**
 * The rounded-square app icon. `fullBleed` is a plain square, for iOS and Android to mask.
 * At 48 px and below it uses the heavier one-colour symbol.
 */
export declare function AppIcon({ size, theme, fullBleed, title, ...rest }: SvgProps & Named & {
    size?: number;
    theme?: AppIconTheme;
    fullBleed?: boolean;
}): import("react").JSX.Element;
