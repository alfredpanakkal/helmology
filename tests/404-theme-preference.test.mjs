import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const html = readFileSync(new URL("../public/404.html", import.meta.url), "utf8");

function runThemeBootstrap(storedTheme, prefersDark, storageAvailable = true) {
  const script = html.match(/<script>([\\s\\S]*?)<\\/script>/)?.[1];
  assert.ok(script, "404 page must bootstrap the saved theme before first paint");

  const classes = new Set();
  const classList = {
    toggle(name, enabled) {
      if (enabled) classes.add(name);
      else classes.delete(name);
    },
  };

  runInNewContext(script, {
    localStorage: {
      getItem() {
        if (!storageAvailable) throw new Error("storage unavailable");
        return storedTheme;
      },
    },
    window: { matchMedia: () => ({ matches: prefersDark }) },
    document: { documentElement: { classList } },
  });

  return classes;
}

test("404 page honours an explicitly saved dark theme over a light system theme", () => {
  const classes = runThemeBootstrap("dark", false);
  assert.equal(classes.has("dark"), true);
  assert.equal(classes.has("light"), false);
});

test("404 page honours an explicitly saved light theme over a dark system theme", () => {
  const classes = runThemeBootstrap("light", true);
  assert.equal(classes.has("light"), true);
  assert.equal(classes.has("dark"), false);
});

test("404 page follows the system theme when the saved preference is system", () => {
  assert.equal(runThemeBootstrap("system", true).has("dark"), true);
  assert.equal(runThemeBootstrap("system", false).has("light"), true);
});

test("404 page falls back without throwing when browser storage is unavailable", () => {
  assert.doesNotThrow(() => runThemeBootstrap(null, true, false));
  assert.match(
    html,
    /@media\\(prefers-color-scheme:dark\\)\\{\\:root:not\\(\\.light\\):not\\(\\.dark\\)\\{/,
    "system-theme CSS must remain active when storage cannot be read",
  );
});
