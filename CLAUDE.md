# Gnomonic brand

The one source of the logos and palettes of Gnomonic and its products (Teamstead) for the
admin, the website and every app. `README.md` says how apps use it and the brand rules. This
repo is public: nothing private goes in it (no keys, no customer data, no internal plans).

- One folder per brand (`gnomonic/`, `teamstead/`), each holding the owner's asset pack as
  delivered: `svg/`, `png/`, `README.txt`. Don't redraw the art; a change to it comes from the
  owner. Components for a brand live in `src/<brand>/`; every brand offers the same four
  (`Mark`, `Wordmark`, `Lockup`, `AppIcon`) and its `colors`.
- `src/gnomonic/paths.ts` copies Gnomonic's drawings from `gnomonic/svg/`.
  `src/teamstead/art.ts` is generated from `teamstead/svg/` by `npm run art`; don't edit it.
  `npm test` renders every component and checks it against the masters; keep it passing.
- `dist/` is committed because apps install from a git tag. Run `npm run build` and commit
  `dist/` with any change to `src/`. CI (`npm run check`) fails when they differ.
- Components are plain React `<svg>` with no styling library and no text of their own (names
  come in through `title`), so any app can use them.
- Releases are git tags (`v2.0.0`). Semver: a prop or a file path removed or renamed is a
  major version.
- Branch and open a pull request; merge with a merge commit. Tag after the merge.
