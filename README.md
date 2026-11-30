# Gnomonic brand

The one source for Gnomonic's logo: the symbol, the wordmark, the stacked lockup, app icons
and the palette. The admin console, the website and every app take the logo from here.

## Use it in an app

Install a tagged version straight from GitHub (no registry, no token):

```
npm install github:Gnomonic-LLC/brand#v1.0.0
```

Draw the logo with the components. Ink parts use the text color, so set it around them and
they follow light and dark mode. The copper bar follows the Mantine theme's copper.

```tsx
import { Mark, Wordmark, Lockup, AppIcon } from "@gnomonic/brand";

<Mark size={28} title="Gnomonic" />           // the symbol; below 64 px it is one colour
<Wordmark height={16} variant="compact" />     // "primary" (default) or "compact"
<Lockup width={240} />                         // symbol above the wordmark
<AppIcon size={64} theme="dark" />             // dark, light, copper, ink; fullBleed for iOS/Android
```

Pass `title` to name the logo for screen readers; without it the logo is hidden from them.
In Mantine, wrap it in `<Box c="var(--mantine-color-text)">` (or pass `color`) to set the ink.

The palette is `colors` (`ink`, `white`, `nearBlack`, `copper`, `lightCopper`).
The files are there too: `@gnomonic/brand/svg/...` and `@gnomonic/brand/png/...`.

**Tab icons.** From the app's root, copy `icon.svg`, `favicon.ico` and `apple-icon.png` into
`app/` and commit them:

```
npx gnomonic-brand-icons        # or: npx gnomonic-brand-icons src/app
```

## Rules

- Mostly ink on white. Copper is a rare accent: the symbol's crossbar only. Light copper is for
  dark backgrounds only. No gradients, shadows or effects.
- Don't place the symbol beside the wordmark (the symbol is the wordmark's G). Use the lockup.
- Below 64 px the symbol is one colour and uses the heavier small drawing. The components do
  this for you; app icons switch at 48 px and below.
- Clear space: half the symbol height on all sides.

## What's here

| Folder | |
|---|---|
| `svg/` | Master vector files. Use these wherever you can. |
| `png/` | Raster exports, transparent except app icons. App icons at 16-1024 px; `*-fullbleed` is unrounded. |
| `src/` | The components and palette. The drawings in `src/paths.ts` are copied from `svg/`. |
| `dist/` | Built from `src/` and committed, because apps install from git. |
| `bin/icons.mjs` | The tab-icon copier. |

## Changing the logo

1. Replace the files in `svg/` and `png/`, and update `src/paths.ts` to match.
2. `npm run build`, then `npm test` (it checks the components against `svg/`).
3. Open a pull request. When it is merged, tag a new version (`v1.1.0`, or `v2.0.0` if a
   component's props change) and bump the tag in each app, then rerun `npx gnomonic-brand-icons`.

The Gnomonic name, logo and marks are trademarks of Gnomonic LLC. The repository is public so
apps can install it; that is not a license to use the marks.
