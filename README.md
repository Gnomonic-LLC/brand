# Gnomonic brand

The one source for the logos of Gnomonic and its products: symbols, wordmarks, lockups, app
icons and palettes. The admin console, the website and every app take their logos from here.

| Brand | Folder | Import |
|---|---|---|
| Gnomonic (the company) | `gnomonic/` | `@gnomonic/brand` or `@gnomonic/brand/gnomonic` |
| Teamstead Ops, by Gnomonic | `teamstead/` | `@gnomonic/brand/teamstead` |

Everything for a brand is in its one folder: the owner's asset pack as delivered (`svg/` master
vector files, `png/` raster exports, `README.txt` with that brand's colours, type and rules) and
the brand's components (`index.tsx`).

## Use it in an app

Install a tagged version straight from GitHub (no registry, no token):

```
npm install github:Gnomonic-LLC/brand#v2.0.0
```

Draw the logo with the components. Ink parts use the text color, so set it around them and
they follow light and dark mode. Every brand has the same four components:

```tsx
import { Mark, Wordmark, Lockup, AppIcon } from "@gnomonic/brand";            // Gnomonic
import { Mark, Wordmark, Lockup, AppIcon } from "@gnomonic/brand/teamstead";  // Teamstead Ops

<Mark size={28} title="Gnomonic" />   // the symbol
<Wordmark height={16} />              // the name alone
<Lockup />                            // symbol and name together
<AppIcon size={64} theme="dark" />    // rounded-square icon; fullBleed for iOS/Android
```

Pass `title` to name the logo for screen readers; without it the logo is hidden from them.
In Mantine, wrap it in `<Box c="var(--mantine-color-text)">` (or pass `color`) to set the ink.
Each brand also exports its palette as `colors`.

- **Gnomonic:** `Wordmark variant="compact"` for small spaces; `Lockup` is stacked. The copper
  bar follows the Mantine theme's copper. App icon themes: dark, light, copper, ink.
- **Teamstead:** `Lockup` is horizontal with the BY GNOMONIC tagline; `tagline={false}` drops it,
  `layout="stacked"` stacks it (the stacked lockup always has the tagline). Gold and the tagline
  grey switch for dark mode by themselves, following the page's `color-scheme` (Mantine sets it;
  elsewhere set it on `<html>`); older browsers keep the light colours.
  App icon themes: dark (primary), light, gold.

The files are there too, for example `@gnomonic/brand/teamstead/svg/symbol/teamstead-symbol-light.svg`.

**Tab icons.** From the app's root, copy `icon.svg`, `favicon.ico` and `apple-icon.png` into
`app/` and commit them:

```
npx gnomonic-brand-icons                     # Gnomonic
npx gnomonic-brand-icons --brand teamstead   # Teamstead Ops; add a folder if it isn't ./app
```

## Rules

Each brand's `README.txt` has its full rules. In short:

- **Gnomonic:** mostly ink on white; copper only on the symbol's crossbar. Don't place the
  symbol beside the wordmark (it is the wordmark's G); use the lockup. Below 64 px the symbol is
  one colour and heavier (the components do this).
- **Teamstead:** ink and gold; the horizontal lockup with the tagline is the primary logo. App
  icons at 32 px and below use the simplified mark (the components do this).
- No gradients, shadows or effects. Clear space: half the symbol height on all sides.

## What's here

| | |
|---|---|
| `gnomonic/`, `teamstead/` | One folder per brand: `svg/`, `png/`, `README.txt`, and its components (`index.tsx`). |
| `index.ts` | The default entry point, which is Gnomonic's. |
| `dist/` | Built from the `.ts` files and committed, because apps install from git. |
| `scripts/teamstead-art.mjs` | Reads Teamstead's outlined type from its SVGs into `teamstead/art.ts`. |
| `bin/icons.mjs` | The tab-icon copier. |
| `test/` | Renders every component and checks it against the brand's SVGs. |

## Changing a logo, or adding a brand

1. Replace the brand's folder with the new pack (or add a new folder for a new brand).
2. Update the brand's `.ts` files to match. For Teamstead, run `npm run art`. A new brand gets its own
   `<brand>/index.tsx`, an entry in `package.json` `exports`, its icons in `bin/icons.mjs`,
   and a test.
3. `npm run build`, then `npm test`.
4. Open a pull request. When it is merged, tag a new version (`v2.1.0`, or `v3.0.0` if a prop
   or a file path changes), bump the tag in each app, and rerun `npx gnomonic-brand-icons`.

The Gnomonic and Teamstead names, logos and marks are trademarks of Gnomonic LLC. The
repository is public so apps can install it; that is not a license to use the marks.
