#!/usr/bin/env node
// Copies a brand's browser-tab icons into a Next.js app's app/ folder:
//   icon.svg       the dark app icon, small drawing (Next serves it as the tab icon)
//   favicon.ico    16, 32 and 48 px, for browsers that want an .ico
//   apple-icon.png 180 px, for the iPhone home screen
//
// Run it from the app's root after installing or updating @gnomonic/brand, and commit the files:
//   npx gnomonic-brand-icons                       (Gnomonic's icons into ./app)
//   npx gnomonic-brand-icons --brand teamstead     (Teamstead's)
//   npx gnomonic-brand-icons --brand teamstead src/app

import { copyFileSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const BRANDS = {
  gnomonic: [
    ["svg/app-icon/gnomonic-appicon-dark-small.svg", "icon.svg"],
    ["png/favicon/favicon.ico", "favicon.ico"],
    ["png/app-icon/dark/gnomonic-appicon-dark-180.png", "apple-icon.png"],
  ],
  teamstead: [
    ["svg/app-icon/teamstead-appicon-dark-small.svg", "icon.svg"],
    ["png/favicon/favicon.ico", "favicon.ico"],
    ["png/app-icon/dark/teamstead-appicon-dark-180.png", "apple-icon.png"],
  ],
};

// Takes --brand teamstead or --brand=teamstead, and one folder.
const args = process.argv.slice(2);
let brand = "gnomonic";
const at = args.findIndex((a) => a === "--brand" || a.startsWith("--brand="));
if (at !== -1) {
  const [flag] = args.splice(at, 1);
  brand = flag.includes("=") ? flag.slice("--brand=".length) : args.splice(at, 1)[0];
}
if (!brand || !Object.hasOwn(BRANDS, brand)) {
  const problem = brand ? `Unknown brand "${brand}".` : "--brand needs a name.";
  console.error(`${problem} Brands: ${Object.keys(BRANDS).join(", ")}`);
  process.exit(1);
}

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..", brand);
const target = resolve(args[0] ?? "app");
if (!existsSync(target)) {
  console.error(`No folder at ${target}. Pass the app folder, for example: npx gnomonic-brand-icons src/app`);
  process.exit(1);
}

for (const [from, to] of BRANDS[brand]) {
  copyFileSync(join(root, from), join(target, to));
  console.log(`${to} <- ${brand}/${from}`);
}
