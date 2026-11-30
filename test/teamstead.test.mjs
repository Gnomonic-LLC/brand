// Renders each Teamstead component and checks it draws the same shapes as the master files in
// teamstead/svg/. Logo colors follow the page (currentColor, light-dark), so those compare
// shapes only; app icons have fixed colors, so they compare colors too.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AppIcon, Lockup, Mark, Wordmark } from "../dist/teamstead/index.js";

const svg = (p) => readFileSync(new URL(`../teamstead/svg/${p}`, import.meta.url), "utf8");
const html = (el) => renderToStaticMarkup(el);

const GEOMETRY = ["x", "y", "width", "height", "rx", "d"];
function shapes(s, withFill = false) {
  return [...s.matchAll(/<(rect|path)\b([^>]*)>/g)]
    .map(([, tag, attrs]) => {
      const get = (n) => attrs.match(new RegExp(`\\s${n}="([^"]*)"`))?.[1];
      const parts = GEOMETRY.map((n) => `${n}=${get(n) ?? ""}`);
      if (withFill) parts.push(`fill=${(get("fill") ?? "").toUpperCase()}`, `stroke=${get("stroke") ?? ""}`);
      return `${tag} ${parts.join(" ")}`;
    })
    .sort();
}
const viewBox = (s) => s.match(/viewBox="([^"]+)"/)[1];

test("Mark matches the symbol master", () => {
  assert.deepEqual(shapes(html(h(Mark))), shapes(svg("symbol/teamstead-symbol-light.svg")));
});

test("Wordmark matches the wordmark master", () => {
  const out = html(h(Wordmark));
  const master = svg("wordmark/teamstead-wordmark-ink.svg");
  assert.equal(viewBox(out), viewBox(master));
  assert.deepEqual(shapes(out), shapes(master));
});

test("Lockups match the lockup masters", () => {
  const cases = [
    [{}, "lockup/teamstead-horizontal-tagline-light.svg"],
    [{ tagline: false }, "lockup/teamstead-horizontal-light.svg"],
    [{ layout: "stacked" }, "lockup/teamstead-stacked-light.svg"],
  ];
  for (const [props, file] of cases) {
    const out = html(h(Lockup, props));
    assert.equal(viewBox(out), viewBox(svg(file)), file);
    assert.deepEqual(shapes(out), shapes(svg(file)), file);
  }
  assert.match(html(h(Lockup, { layout: "stacked" })), /translate\(151 0\)/);
});

test("AppIcon matches the app icon masters", () => {
  for (const t of ["dark", "light", "gold"]) {
    assert.deepEqual(shapes(html(h(AppIcon, { theme: t, size: 128 })), true), shapes(svg(`app-icon/teamstead-appicon-${t}.svg`), true), t);
    assert.deepEqual(shapes(html(h(AppIcon, { theme: t, size: 32 })), true), shapes(svg(`app-icon/teamstead-appicon-${t}-small.svg`), true), `${t} small`);
    assert.deepEqual(shapes(html(h(AppIcon, { theme: t, size: 128, fullBleed: true })), true), shapes(svg(`app-icon/teamstead-appicon-${t}-fullbleed.svg`), true), `${t} full bleed`);
  }
});

test("a title names the logo; without one it is hidden", () => {
  assert.match(html(h(Lockup, { title: "Teamstead" })), /role="img" aria-label="Teamstead"/);
  assert.match(html(h(Mark)), /aria-hidden="true"/);
});
