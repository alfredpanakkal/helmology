import React, { createContext, useContext, useEffect, useState } from "react";
import {
  readThemePreference,
  resolveThemePreference,
  watchSystemTheme,
  writeThemePreference,
} from "@/lib/theme-preference.mjs";

type Theme = "dark" | "light" | "system";

interface ThemeProviderProps {
  children: React.ReactNode;
  defaultTheme?: Theme;
  storageKey?: string;
}

interface ThemeProviderState {
  theme: Theme;
  resolvedTheme: "dark" | "light";
  setTheme: (theme: Theme) => void;
}

const initialState: ThemeProviderState = {
  theme: "system",
  resolvedTheme: "light",
  setTheme: () => null,
};

const ThemeProviderContext = createContext<ThemeProviderState>(initialState);

export function ThemeProvider({
  children,
  defaultTheme = "system",
  storageKey = "vite-ui-theme",
}: ThemeProviderProps) {
  const [theme, setThemeState] = useState<Theme>(() =>
    readThemePreference(storageKey, defaultTheme, () => window.localStorage),
  );
  const [resolvedTheme, setResolvedTheme] = useState<"dark" | "light">(() => {
    try {
      return resolveThemePreference(
        theme,
        window.matchMedia("(prefers-color-scheme: dark)").matches,
      );
    } catch {
      return resolveThemePreference(theme, false);
    }
  });

  useEffect(() => {
    const root = window.document.documentElement;
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const applyTheme = (resolved: "dark" | "light") => {
      root.classList.remove("light", "dark");
      root.classList.add(resolved);
      setResolvedTheme(resolved);
    };

    const updateTheme = () => {
      applyTheme(resolveThemePreference(theme, mediaQuery.matches));
    };

    updateTheme();
    return watchSystemTheme(theme, mediaQuery, applyTheme);
  }, [theme]);

  const setTheme = (newTheme: Theme) => {
    writeThemePreference(storageKey, newTheme, () => window.localStorage);
    setThemeState(newTheme);
  };

  const value = {
    theme,
    resolvedTheme,
    setTheme,
  };

  return (
    <ThemeProviderContext.Provider value={value}>
      {children}
    </ThemeProviderContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeProviderContext);
  if (context === undefined)
    throw new Error("useTheme must be used within a ThemeProvider");
  return context;
};
