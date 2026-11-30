// Renders each component and checks it draws the same lines as the master files in svg/.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AppIcon, Lockup, Mark, Wordmark } from "../dist/gnomonic/index.js";

const svg = (p) => readFileSync(new URL(`../gnomonic/svg/${p}`, import.meta.url), "utf8");
const paths = (s) => [...s.matchAll(/ d="([^"]+)"/g)].map((m) => m[1]).sort();
const html = (el) => renderToStaticMarkup(el);

test("Mark matches the symbol masters", () => {
  assert.deepEqual(paths(html(h(Mark, { size: 128 }))), paths(svg("symbol/gnomonic-symbol-light.svg")));
  assert.deepEqual(paths(html(h(Mark, { size: 128, tone: "mono" }))), paths(svg("symbol/gnomonic-symbol-ink.svg")));
  assert.deepEqual(paths(html(h(Mark, { size: 32 }))), paths(svg("symbol/gnomonic-symbol-small-ink.svg")));
});

test("Wordmark matches the wordmark masters", () => {
  assert.deepEqual(paths(html(h(Wordmark))), paths(svg("wordmark/gnomonic-wordmark-ink.svg")));
  assert.deepEqual(paths(html(h(Wordmark, { variant: "compact" }))), paths(svg("wordmark/gnomonic-wordmark-compact-ink.svg")));
});

test("Lockup matches the stacked master", () => {
  assert.deepEqual(paths(html(h(Lockup))), paths(svg("lockup/gnomonic-stacked-light.svg")));
});

test("AppIcon matches the app icon masters", () => {
  for (const t of ["dark", "light", "copper", "ink"]) {
    assert.deepEqual(paths(html(h(AppIcon, { theme: t, size: 128 }))), paths(svg(`app-icon/gnomonic-appicon-${t}.svg`)), t);
    assert.deepEqual(paths(html(h(AppIcon, { theme: t, size: 32 }))), paths(svg(`app-icon/gnomonic-appicon-${t}-small.svg`)), `${t} small`);
  }
});

test("a title names the logo; without one it is hidden", () => {
  assert.match(html(h(Mark, { title: "Gnomonic" })), /role="img" aria-label="Gnomonic"/);
  assert.match(html(h(Mark)), /aria-hidden="true"/);
});
