# Gnomonic brand

The one source of Gnomonic's logo and palette for the admin, the website and every app.
`README.md` says how apps use it and the brand rules. This repo is public: nothing private
goes in it (no keys, no customer data, no internal plans).

- The master art is `svg/` and `png/`, from the owner's asset pack. Don't redraw it; a change
  to the art comes from the owner.
- `src/paths.ts` copies the drawings from `svg/`. `npm test` renders every component and
  checks it against the masters; keep it passing.
- `dist/` is committed because apps install from a git tag. Run `npm run build` and commit
  `dist/` with any change to `src/`. CI (`npm run check`) fails when they differ.
- Components are plain React `<svg>` with no styling library and no text of their own (names
  come in through `title`), so any app can use them.
- Releases are git tags (`v1.0.0`). Semver: a prop removed or renamed is a major version.
- Branch and open a pull request; merge with a merge commit. Tag after the merge.
