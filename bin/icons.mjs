#!/usr/bin/env node
// Copies Gnomonic's browser-tab icons into a Next.js app's app/ folder:
//   icon.svg       the dark app icon, small drawing (Next serves it as the tab icon)
//   favicon.ico    16, 32 and 48 px, for browsers that want an .ico
//   apple-icon.png 180 px, for the iPhone home screen
//
// Run it from the app's root after installing or updating @gnomonic/brand:
//   npx gnomonic-brand-icons          (writes to ./app)
//   npx gnomonic-brand-icons src/app  (or another folder)
// Commit the copied files.

import { copyFileSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const target = resolve(process.argv[2] ?? "app");

if (!existsSync(target)) {
  console.error(`No folder at ${target}. Pass the app folder, for example: npx gnomonic-brand-icons src/app`);
  process.exit(1);
}

const FILES = [
  ["svg/app-icon/gnomonic-appicon-dark-small.svg", "icon.svg"],
  ["png/favicon/favicon.ico", "favicon.ico"],
  ["png/app-icon/dark/gnomonic-appicon-dark-180.png", "apple-icon.png"],
];

for (const [from, to] of FILES) {
  copyFileSync(join(root, from), join(target, to));
  console.log(`${to} <- ${from}`);
}
