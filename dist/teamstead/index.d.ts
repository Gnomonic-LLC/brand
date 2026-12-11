import type { SVGProps } from "react";
export declare const colors: {
    readonly ink: "#26292E";
    readonly gold: "#B57A00";
    readonly muted: "#55565A";
    readonly cream: "#F5F4F1";
    readonly white: "#FFFFFF";
    readonly darkGold: "#F2B705";
    readonly darkMuted: "#A3A5AA";
    readonly darkBackground: "#1A1C20";
    readonly iconTile: "#26292E";
};
/** The default accent: gold, switching for dark mode. Pass any color as `accent` instead. */
export declare const GOLD = "teamstead-gold";
/** App icons at this many pixels and below use the simplified mark. */
export declare const SIMPLE_AT_OR_BELOW = 32;
type SvgProps = Omit<SVGProps<SVGSVGElement>, "children" | "viewBox" | "title">;
type Named = {
    title?: string;
};
/** The symbol alone. `size` is its width in pixels. `tone="mono"` is one colour. */
export declare function Mark({ size, tone, accent, title, ...rest }: SvgProps & Named & {
    size?: number;
    tone?: "color" | "mono";
    accent?: string;
}): import("react").JSX.Element;
/** TEAMSTEAD OPS alone, one colour. `height` in pixels. */
export declare function Wordmark({ height, title, ...rest }: SvgProps & Named & {
    height?: number;
}): import("react").JSX.Element;
type LockupLayout = {
    layout?: "horizontal";
    tagline?: boolean;
} | {
    layout: "stacked";
    tagline?: true;
};
/**
 * The lockup. "horizontal" (the primary one) has the BY GNOMONIC tagline unless
 * `tagline={false}`; "stacked" always has it. `height` in pixels. `tone="mono"` is one colour.
 */
export declare function Lockup({ layout, tagline, height, tone, accent, title, ...rest }: SvgProps & Named & LockupLayout & {
    height?: number;
    tone?: "color" | "mono";
    accent?: string;
}): import("react").JSX.Element;
export type AppIconTheme = "dark" | "light" | "gold";
/**
 * The rounded-square app icon; dark is the primary one. `fullBleed` is a plain square, for
 * iOS and Android to mask. At 32 px and below it uses the simplified mark (bar and one column).
 */
export declare function AppIcon({ size, theme, fullBleed, title, ...rest }: SvgProps & Named & {
    size?: number;
    theme?: AppIconTheme;
    fullBleed?: boolean;
}): import("react").JSX.Element;
export {};
