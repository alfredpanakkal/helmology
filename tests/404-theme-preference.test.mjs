import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const html = readFileSync(new URL("../public/404.html", import.meta.url), "utf8");

function runThemeBootstrap(storedTheme, storageAvailable = true) {
  const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
  assert.ok(script, "404 page must bootstrap the saved theme before first paint");

  const classes = new Set();
  const classList = {
    add(name) { classes.add(name); },
  };

  runInNewContext(script, {
    localStorage: {
      getItem() {
        if (!storageAvailable) throw new Error("storage unavailable");
        return storedTheme;
      },
    },
    document: { documentElement: { classList } },
  });

  return classes;
}

test("404 page honours an explicitly saved dark theme over a light system theme", () => {
  const classes = runThemeBootstrap("dark");
  assert.equal(classes.has("dark"), true);
  assert.equal(classes.has("light"), false);
});

test("404 page honours an explicitly saved light theme over a dark system theme", () => {
  const classes = runThemeBootstrap("light");
  assert.equal(classes.has("light"), true);
  assert.equal(classes.has("dark"), false);
});

test("404 page follows the system theme when the saved preference is system", () => {
  const classes = runThemeBootstrap("system");
  assert.equal(classes.size, 0);
  assert.match(
    html,
    /@media\(prefers-color-scheme:dark\)\{:root:not\(\.light\):not\(\.dark\)\{/,
    "system theme must be controlled by the system media query",
  );
});

test("404 page falls back to the system theme when browser storage is unavailable", () => {
  const classes = runThemeBootstrap(null, false);
  assert.equal(classes.size, 0);
  assert.match(
    html,
    /@media\(prefers-color-scheme:dark\)\{:root:not\(\.light\):not\(\.dark\)\{/,
    "system-theme CSS must remain active when storage cannot be read",
  );
});
