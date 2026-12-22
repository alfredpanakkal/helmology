import test from "node:test";
import assert from "node:assert/strict";
import {
  readThemePreference,
  resolveThemePreference,
  writeThemePreference,
  watchSystemTheme,
} from "../src/lib/theme-preference.mjs";

test("valid stored theme values are preserved", () => {
  const storage = { getItem: () => "dark" };
  assert.equal(readThemePreference("theme", "system", () => storage), "dark");
});

test("invalid stored theme values fall back to the configured default", () => {
  const storage = { getItem: () => "unexpected" };
  assert.equal(readThemePreference("theme", "system", () => storage), "system");
});

test("unavailable storage does not prevent the app from loading", () => {
  assert.equal(
    readThemePreference("theme", "system", () => {
      throw new Error("storage blocked");
    }),
    "system",
  );
});

test("theme changes are persisted when browser storage is available", () => {
  let saved;
  writeThemePreference("theme", "dark", () => ({
    setItem: (key, value) => { saved = [key, value]; },
  }));
  assert.deepEqual(saved, ["theme", "dark"]);
});

test("theme changes still apply when browser storage is unavailable", () => {
  assert.doesNotThrow(() =>
    writeThemePreference("theme", "dark", () => {
      throw new Error("storage blocked");
    }),
  );
});

test("system theme changes are observed and the listener is removed", () => {
  let listener;
  let removed;
  const mediaQuery = {
    matches: false,
    addEventListener: (_type, callback) => { listener = callback; },
    removeEventListener: (_type, callback) => { removed = callback; },
  };
  const changes = [];
  const unsubscribe = watchSystemTheme("system", mediaQuery, (theme) => changes.push(theme));

  mediaQuery.matches = true;
  listener();
  assert.deepEqual(changes, ["dark"]);

  unsubscribe();
  assert.equal(removed, listener);
});

test("explicit themes do not subscribe to operating-system changes", () => {
  let subscribed = false;
  const mediaQuery = {
    matches: false,
    addEventListener: () => { subscribed = true; },
    removeEventListener: () => {},
  };
  const unsubscribe = watchSystemTheme("dark", mediaQuery, () => {});
  unsubscribe();
  assert.equal(subscribed, false);
});

test("initial theme resolution respects an explicit saved preference", () => {
  assert.equal(resolveThemePreference("dark", false), "dark");
  assert.equal(resolveThemePreference("light", true), "light");
});

test("initial system theme resolution follows the operating-system preference", () => {
  assert.equal(resolveThemePreference("system", true), "dark");
  assert.equal(resolveThemePreference("system", false), "light");
});
