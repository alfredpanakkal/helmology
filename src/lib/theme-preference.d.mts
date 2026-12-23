export type ThemePreference = "dark" | "light" | "system";
export type ResolvedTheme = "dark" | "light";

export function readThemePreference(
  storageKey: string,
  fallback: ThemePreference,
  getStorage: () => Pick<Storage, "getItem">,
): ThemePreference;

export function writeThemePreference(
  storageKey: string,
  theme: ThemePreference,
  getStorage: () => Pick<Storage, "setItem">,
): void;

export function watchSystemTheme(
  theme: ThemePreference,
  mediaQuery: MediaQueryList,
  onChange: (theme: ResolvedTheme) => void,
): () => void;

export function resolveThemePreference(
  theme: ThemePreference,
  prefersDark: boolean,
): ResolvedTheme;
