export function resolveThemePreference(theme, prefersDark) {
  return theme === "system" ? (prefersDark ? "dark" : "light") : theme;
}

const VALID_THEMES = new Set(["light", "dark", "system"]);

export function readThemePreference(storageKey, fallback, getStorage) {
  try {
    const saved = getStorage().getItem(storageKey);
    return VALID_THEMES.has(saved) ? saved : fallback;
  } catch {
    return fallback;
  }
}

export function writeThemePreference(storageKey, theme, getStorage) {
  try {
    getStorage().setItem(storageKey, theme);
  } catch {
    // Theme changes should still work when browser storage is unavailable.
  }
}

export function watchSystemTheme(theme, mediaQuery, onChange) {
  if (theme !== "system") return () => {};

  const handleChange = () => onChange(mediaQuery.matches ? "dark" : "light");

  if (typeof mediaQuery.addEventListener === "function") {
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }

  mediaQuery.addListener(handleChange);
  return () => mediaQuery.removeListener(handleChange);
}
